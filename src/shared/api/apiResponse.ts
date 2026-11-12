export type ApiResponse<T> = {
    success: boolean,
    message: string,
    fromCache?: boolean,
    data: T,
}

export type ApiResponseError = {
    error: {
        success: boolean,
        message: string,
    }
}