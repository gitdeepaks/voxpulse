export const pollQueryOptions = (_slug: string) => ({
  queryKey: ["poll", _slug] as const,
  queryFn: () => null,
})

export const analyticsQueryOptions = (_pollId: string) => ({
  queryKey: ["analytics", _pollId] as const,
  queryFn: () => null,
})

export const listMineQueryOptions = () => ({
  queryKey: ["polls", "mine"] as const,
  queryFn: () => null,
})
