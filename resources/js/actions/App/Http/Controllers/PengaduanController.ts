import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
dashboard.url = (options?: RouteQueryOptions) => {




    return dashboard.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::dashboard
* @see app/Http/Controllers/PengaduanController.php:13
* @route '/'
*/
dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dashboard.form = dashboardForm

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengaduan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
index.url = (options?: RouteQueryOptions) => {




    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:18
* @route '/pengaduan'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengaduan/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
create.url = (options?: RouteQueryOptions) => {




    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:29
* @route '/pengaduan/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:36
* @route '/pengaduan'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengaduan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:36
* @route '/pengaduan'
*/
store.url = (options?: RouteQueryOptions) => {




    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:36
* @route '/pengaduan'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:36
* @route '/pengaduan'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:36
* @route '/pengaduan'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengaduan/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
show.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }


    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)


    const parsedArgs = {
        id: args.id,
    }

    return show.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:53
* @route '/pengaduan/{id}'
*/
showForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\PengaduanController::updateStatus
* @see app/Http/Controllers/PengaduanController.php:63
* @route '/pengaduan/{id}/status'
*/
export const updateStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

updateStatus.definition = {
    methods: ["post"],
    url: '/pengaduan/{id}/status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PengaduanController::updateStatus
* @see app/Http/Controllers/PengaduanController.php:63
* @route '/pengaduan/{id}/status'
*/
updateStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }


    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)


    const parsedArgs = {
        id: args.id,
    }

    return updateStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::updateStatus
* @see app/Http/Controllers/PengaduanController.php:63
* @route '/pengaduan/{id}/status'
*/
updateStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::updateStatus
* @see app/Http/Controllers/PengaduanController.php:63
* @route '/pengaduan/{id}/status'
*/
const updateStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::updateStatus
* @see app/Http/Controllers/PengaduanController.php:63
* @route '/pengaduan/{id}/status'
*/
updateStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, options),
    method: 'post',
})

updateStatus.form = updateStatusForm

const PengaduanController = { dashboard, index, create, store, show, updateStatus }

export default PengaduanController