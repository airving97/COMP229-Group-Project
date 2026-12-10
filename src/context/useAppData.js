import { useContext } from 'react'
import { AppDataContext } from './appData.js'

export function useAppData() {
  return useContext(AppDataContext)
}
