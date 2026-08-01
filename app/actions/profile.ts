'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { userProfile, gameSession } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { nanoid } from 'better-auth'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function getOrCreateProfile() {
  const userId = await getUserId()
  const existing = await db
    .select()
    .from(userProfile)
    .where(eq(userProfile.userId, userId))
    .limit(1)

  if (existing.length > 0) return existing[0]

  const [created] = await db.insert(userProfile).values({
    id: nanoid(),
    userId,
    coins: 10000,
    level: 1,
    totalWon: 0,
    gamesPlayed: 0,
  }).returning()

  return created
}

export async function recordGameResult(
  game: string,
  betAmount: number,
  outcome: 'win' | 'loss',
  coinsChange: number
) {
  const userId = await getUserId()

  const [profile] = await db
    .select()
    .from(userProfile)
    .where(eq(userProfile.userId, userId))
    .limit(1)

  if (!profile) throw new Error('Profile not found')

  const newCoins = Math.max(0, profile.coins + coinsChange)
  const newTotalWon = profile.totalWon + (outcome === 'win' ? coinsChange : 0)

  await db.update(userProfile)
    .set({
      coins: newCoins,
      gamesPlayed: profile.gamesPlayed + 1,
      totalWon: newTotalWon,
      updatedAt: new Date(),
    })
    .where(eq(userProfile.userId, userId))

  await db.insert(gameSession).values({
    id: nanoid(),
    userId,
    game,
    betAmount,
    outcome,
    coinsChange,
  })

  revalidatePath('/')
  return newCoins
}

export async function getRecentSessions() {
  const userId = await getUserId()
  return db
    .select()
    .from(gameSession)
    .where(eq(gameSession.userId, userId))
    .orderBy(desc(gameSession.createdAt))
    .limit(10)
}
