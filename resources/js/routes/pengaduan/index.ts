import { queryParams, type RouteQueryOptions, type RouteDefinition } from '../../wayfinder'

export const pengaduan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengaduan.url(options),
    method: 'get',
})

pengaduan.definition = {
    methods: ['get', 'head'],
    url: '/pengaduan',
} satisfies RouteDefinition<['get','head']>

pengaduan.url = (options?: RouteQueryOptions) => {
    return pengaduan.definition.url + queryParams(options)
}

pengaduan.get = pengaduan