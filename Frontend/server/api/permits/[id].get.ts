import { defineEventHandler, getRouterParam, createError } from 'h3'
import { getPermitById } from './index'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  return await getPermitById(Number(id))
})

