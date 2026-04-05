import { queryParams, type RouteQueryOptions, type RouteDefinition } from '../../wayfinder'

export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ['get', 'head'],
    url: '/',
} satisfies RouteDefinition<['get','head']>

home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

home.get = home