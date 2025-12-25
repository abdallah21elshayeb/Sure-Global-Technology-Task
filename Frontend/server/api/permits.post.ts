import { defineEventHandler, readBody } from 'h3'
import { createPermit } from './permits'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return await createPermit(body)
})

