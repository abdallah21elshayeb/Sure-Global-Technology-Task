import { defineEventHandler } from 'h3'
import { getPermits } from './permits'

export default defineEventHandler(async (event) => {
  return await getPermits()
})

