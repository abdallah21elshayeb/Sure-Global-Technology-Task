import { defineEventHandler, readBody, getRouterParam, createError } from 'h3'
import { updatePermit } from './index'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  return await updatePermit(Number(id), body)
})

