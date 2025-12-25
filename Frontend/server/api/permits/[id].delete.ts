import { defineEventHandler, getRouterParam, createError } from 'h3'
import { deletePermit } from './index'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  return await deletePermit(Number(id))
})

