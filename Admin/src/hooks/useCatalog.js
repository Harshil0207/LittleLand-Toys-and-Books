import { useCallback, useEffect, useMemo, useState } from 'react'
import { createCategory, createSubcategory, getCategories, getSubcategoriesByCategory } from '../api/catalogApi'
import toast from 'react-hot-toast'

export default function useCatalog() {
  const [categories, setCategories] = useState([])
  const [subMap, setSubMap] = useState({})
  const [newCatAge, setNewCatAge] = useState('')
  const [selectedCatForSub, setSelectedCatForSub] = useState('')
  const [newSubName, setNewSubName] = useState('')

  const loadCats = useCallback(async () => {
    try {
      const res = await getCategories()
      const data = res?.data || res
      setCategories(data?.categories || [])
      const subs = data?.subcategories || []
      const map = {}
      for (const s of subs) {
        const cid = String(s.categoryId)
        if (!map[cid]) map[cid] = []
        map[cid].push(s)
      }
      setSubMap(map)
    } catch (_e) {
      toast.error('Failed to load categories')
    }
  }, [])

  useEffect(() => { loadCats() }, [loadCats])

  const createCat = useCallback(async () => {
    if (!newCatAge.trim()) return toast.error('Age is required')
    try {
      await createCategory(newCatAge.trim())
      toast.success('Category created')
      setNewCatAge('')
      loadCats()
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Create failed')
    }
  }, [newCatAge, loadCats])

  const createSub = useCallback(async () => {
    if (!selectedCatForSub) return toast.error('Select category')
    if (!newSubName.trim()) return toast.error('Name is required')
    try {
      await createSubcategory({ categoryId: selectedCatForSub, name: newSubName.trim() })
      toast.success('Subcategory created')
      setNewSubName('')
      const res = await getSubcategoriesByCategory(selectedCatForSub)
      const subs = (res?.data || res) || []
      setSubMap((prev) => ({ ...prev, [selectedCatForSub]: subs }))
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Create failed')
    }
  }, [newSubName, selectedCatForSub])

  const getSubsFor = useCallback((categoryId) => subMap[categoryId] || [], [subMap])

  return {
    categories,
    subMap,
    getSubsFor,
    loadCats,
    newCatAge,
    setNewCatAge,
    selectedCatForSub,
    setSelectedCatForSub,
    newSubName,
    setNewSubName,
    createCat,
    createSub,
  }
}


