import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from '../../wayfinder'

/**
 * GET /login
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ['get', 'head'],
    url: '/login',
} satisfies RouteDefinition<['get','head']>

login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

login.get = login

/**
 * POST /login
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: '/login',
    method: 'post',
})

store.form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: '/login',
    method: 'post',
})