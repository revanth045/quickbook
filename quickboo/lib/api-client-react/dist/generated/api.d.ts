import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { Bill, ConvertQuoteToInvoiceBody, CreateBillBody, CreateCustomerBody, CreateEstimateBody, CreateInvoiceBody, CreateProductBody, CreatePurchaseOrderBody, CreateQuoteBody, CreateShipmentBody, CreateTaxRateBody, CreateVendorBody, Customer, DashboardStats, Estimate, HealthStatus, InventoryItem, Invoice, PayBillBody, PayInvoiceBody, Product, PurchaseOrder, Quote, Shipment, TaxRate, UpdateBillBody, UpdateCustomerBody, UpdateEstimateBody, UpdateInventoryItemBody, UpdateInvoiceBody, UpdateProductBody, UpdatePurchaseOrderBody, UpdateQuoteBody, UpdateShipmentBody, UpdateTaxRateBody, UpdateVendorBody, Vendor } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get dashboard statistics
 */
export declare const getGetDashboardStatsUrl: () => string;
export declare const getDashboardStats: (options?: RequestInit) => Promise<DashboardStats>;
export declare const getGetDashboardStatsQueryKey: () => readonly ["/api/dashboard/stats"];
export declare const getGetDashboardStatsQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardStats>>>;
export type GetDashboardStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard statistics
 */
export declare function useGetDashboardStats<TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all customers
 */
export declare const getListCustomersUrl: () => string;
export declare const listCustomers: (options?: RequestInit) => Promise<Customer[]>;
export declare const getListCustomersQueryKey: () => readonly ["/api/customers"];
export declare const getListCustomersQueryOptions: <TData = Awaited<ReturnType<typeof listCustomers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListCustomersQueryResult = NonNullable<Awaited<ReturnType<typeof listCustomers>>>;
export type ListCustomersQueryError = ErrorType<unknown>;
/**
 * @summary List all customers
 */
export declare function useListCustomers<TData = Awaited<ReturnType<typeof listCustomers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a customer
 */
export declare const getCreateCustomerUrl: () => string;
export declare const createCustomer: (createCustomerBody: CreateCustomerBody, options?: RequestInit) => Promise<Customer>;
export declare const getCreateCustomerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
        data: BodyType<CreateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
    data: BodyType<CreateCustomerBody>;
}, TContext>;
export type CreateCustomerMutationResult = NonNullable<Awaited<ReturnType<typeof createCustomer>>>;
export type CreateCustomerMutationBody = BodyType<CreateCustomerBody>;
export type CreateCustomerMutationError = ErrorType<unknown>;
/**
 * @summary Create a customer
 */
export declare const useCreateCustomer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
        data: BodyType<CreateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createCustomer>>, TError, {
    data: BodyType<CreateCustomerBody>;
}, TContext>;
/**
 * @summary Get a customer
 */
export declare const getGetCustomerUrl: (id: number) => string;
export declare const getCustomer: (id: number, options?: RequestInit) => Promise<Customer>;
export declare const getGetCustomerQueryKey: (id: number) => readonly [`/api/customers/${number}`];
export declare const getGetCustomerQueryOptions: <TData = Awaited<ReturnType<typeof getCustomer>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCustomerQueryResult = NonNullable<Awaited<ReturnType<typeof getCustomer>>>;
export type GetCustomerQueryError = ErrorType<void>;
/**
 * @summary Get a customer
 */
export declare function useGetCustomer<TData = Awaited<ReturnType<typeof getCustomer>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a customer
 */
export declare const getUpdateCustomerUrl: (id: number) => string;
export declare const updateCustomer: (id: number, updateCustomerBody: UpdateCustomerBody, options?: RequestInit) => Promise<Customer>;
export declare const getUpdateCustomerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
        id: number;
        data: BodyType<UpdateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
    id: number;
    data: BodyType<UpdateCustomerBody>;
}, TContext>;
export type UpdateCustomerMutationResult = NonNullable<Awaited<ReturnType<typeof updateCustomer>>>;
export type UpdateCustomerMutationBody = BodyType<UpdateCustomerBody>;
export type UpdateCustomerMutationError = ErrorType<unknown>;
/**
 * @summary Update a customer
 */
export declare const useUpdateCustomer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
        id: number;
        data: BodyType<UpdateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateCustomer>>, TError, {
    id: number;
    data: BodyType<UpdateCustomerBody>;
}, TContext>;
/**
 * @summary Delete a customer
 */
export declare const getDeleteCustomerUrl: (id: number) => string;
export declare const deleteCustomer: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteCustomerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteCustomer>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteCustomer>>, TError, {
    id: number;
}, TContext>;
export type DeleteCustomerMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCustomer>>>;
export type DeleteCustomerMutationError = ErrorType<unknown>;
/**
 * @summary Delete a customer
 */
export declare const useDeleteCustomer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteCustomer>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteCustomer>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all vendors
 */
export declare const getListVendorsUrl: () => string;
export declare const listVendors: (options?: RequestInit) => Promise<Vendor[]>;
export declare const getListVendorsQueryKey: () => readonly ["/api/vendors"];
export declare const getListVendorsQueryOptions: <TData = Awaited<ReturnType<typeof listVendors>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVendors>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listVendors>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListVendorsQueryResult = NonNullable<Awaited<ReturnType<typeof listVendors>>>;
export type ListVendorsQueryError = ErrorType<unknown>;
/**
 * @summary List all vendors
 */
export declare function useListVendors<TData = Awaited<ReturnType<typeof listVendors>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVendors>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a vendor
 */
export declare const getCreateVendorUrl: () => string;
export declare const createVendor: (createVendorBody: CreateVendorBody, options?: RequestInit) => Promise<Vendor>;
export declare const getCreateVendorMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVendor>>, TError, {
        data: BodyType<CreateVendorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createVendor>>, TError, {
    data: BodyType<CreateVendorBody>;
}, TContext>;
export type CreateVendorMutationResult = NonNullable<Awaited<ReturnType<typeof createVendor>>>;
export type CreateVendorMutationBody = BodyType<CreateVendorBody>;
export type CreateVendorMutationError = ErrorType<unknown>;
/**
 * @summary Create a vendor
 */
export declare const useCreateVendor: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVendor>>, TError, {
        data: BodyType<CreateVendorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createVendor>>, TError, {
    data: BodyType<CreateVendorBody>;
}, TContext>;
/**
 * @summary Get a vendor
 */
export declare const getGetVendorUrl: (id: number) => string;
export declare const getVendor: (id: number, options?: RequestInit) => Promise<Vendor>;
export declare const getGetVendorQueryKey: (id: number) => readonly [`/api/vendors/${number}`];
export declare const getGetVendorQueryOptions: <TData = Awaited<ReturnType<typeof getVendor>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVendor>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getVendor>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetVendorQueryResult = NonNullable<Awaited<ReturnType<typeof getVendor>>>;
export type GetVendorQueryError = ErrorType<void>;
/**
 * @summary Get a vendor
 */
export declare function useGetVendor<TData = Awaited<ReturnType<typeof getVendor>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVendor>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a vendor
 */
export declare const getUpdateVendorUrl: (id: number) => string;
export declare const updateVendor: (id: number, updateVendorBody: UpdateVendorBody, options?: RequestInit) => Promise<Vendor>;
export declare const getUpdateVendorMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateVendor>>, TError, {
        id: number;
        data: BodyType<UpdateVendorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateVendor>>, TError, {
    id: number;
    data: BodyType<UpdateVendorBody>;
}, TContext>;
export type UpdateVendorMutationResult = NonNullable<Awaited<ReturnType<typeof updateVendor>>>;
export type UpdateVendorMutationBody = BodyType<UpdateVendorBody>;
export type UpdateVendorMutationError = ErrorType<unknown>;
/**
 * @summary Update a vendor
 */
export declare const useUpdateVendor: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateVendor>>, TError, {
        id: number;
        data: BodyType<UpdateVendorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateVendor>>, TError, {
    id: number;
    data: BodyType<UpdateVendorBody>;
}, TContext>;
/**
 * @summary Delete a vendor
 */
export declare const getDeleteVendorUrl: (id: number) => string;
export declare const deleteVendor: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteVendorMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteVendor>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteVendor>>, TError, {
    id: number;
}, TContext>;
export type DeleteVendorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteVendor>>>;
export type DeleteVendorMutationError = ErrorType<unknown>;
/**
 * @summary Delete a vendor
 */
export declare const useDeleteVendor: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteVendor>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteVendor>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all products
 */
export declare const getListProductsUrl: () => string;
export declare const listProducts: (options?: RequestInit) => Promise<Product[]>;
export declare const getListProductsQueryKey: () => readonly ["/api/products"];
export declare const getListProductsQueryOptions: <TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListProductsQueryResult = NonNullable<Awaited<ReturnType<typeof listProducts>>>;
export type ListProductsQueryError = ErrorType<unknown>;
/**
 * @summary List all products
 */
export declare function useListProducts<TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a product
 */
export declare const getCreateProductUrl: () => string;
export declare const createProduct: (createProductBody: CreateProductBody, options?: RequestInit) => Promise<Product>;
export declare const getCreateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<CreateProductBody>;
}, TContext>;
export type CreateProductMutationResult = NonNullable<Awaited<ReturnType<typeof createProduct>>>;
export type CreateProductMutationBody = BodyType<CreateProductBody>;
export type CreateProductMutationError = ErrorType<unknown>;
/**
 * @summary Create a product
 */
export declare const useCreateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<CreateProductBody>;
}, TContext>;
/**
 * @summary Get a product
 */
export declare const getGetProductUrl: (id: number) => string;
export declare const getProduct: (id: number, options?: RequestInit) => Promise<Product>;
export declare const getGetProductQueryKey: (id: number) => readonly [`/api/products/${number}`];
export declare const getGetProductQueryOptions: <TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductQueryResult = NonNullable<Awaited<ReturnType<typeof getProduct>>>;
export type GetProductQueryError = ErrorType<void>;
/**
 * @summary Get a product
 */
export declare function useGetProduct<TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a product
 */
export declare const getUpdateProductUrl: (id: number) => string;
export declare const updateProduct: (id: number, updateProductBody: UpdateProductBody, options?: RequestInit) => Promise<Product>;
export declare const getUpdateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<UpdateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<UpdateProductBody>;
}, TContext>;
export type UpdateProductMutationResult = NonNullable<Awaited<ReturnType<typeof updateProduct>>>;
export type UpdateProductMutationBody = BodyType<UpdateProductBody>;
export type UpdateProductMutationError = ErrorType<unknown>;
/**
 * @summary Update a product
 */
export declare const useUpdateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<UpdateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<UpdateProductBody>;
}, TContext>;
/**
 * @summary Delete a product
 */
export declare const getDeleteProductUrl: (id: number) => string;
export declare const deleteProduct: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
export type DeleteProductMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProduct>>>;
export type DeleteProductMutationError = ErrorType<unknown>;
/**
 * @summary Delete a product
 */
export declare const useDeleteProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all quotes
 */
export declare const getListQuotesUrl: () => string;
export declare const listQuotes: (options?: RequestInit) => Promise<Quote[]>;
export declare const getListQuotesQueryKey: () => readonly ["/api/quotes"];
export declare const getListQuotesQueryOptions: <TData = Awaited<ReturnType<typeof listQuotes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listQuotes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listQuotes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListQuotesQueryResult = NonNullable<Awaited<ReturnType<typeof listQuotes>>>;
export type ListQuotesQueryError = ErrorType<unknown>;
/**
 * @summary List all quotes
 */
export declare function useListQuotes<TData = Awaited<ReturnType<typeof listQuotes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listQuotes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a quote
 */
export declare const getCreateQuoteUrl: () => string;
export declare const createQuote: (createQuoteBody: CreateQuoteBody, options?: RequestInit) => Promise<Quote>;
export declare const getCreateQuoteMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createQuote>>, TError, {
        data: BodyType<CreateQuoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createQuote>>, TError, {
    data: BodyType<CreateQuoteBody>;
}, TContext>;
export type CreateQuoteMutationResult = NonNullable<Awaited<ReturnType<typeof createQuote>>>;
export type CreateQuoteMutationBody = BodyType<CreateQuoteBody>;
export type CreateQuoteMutationError = ErrorType<unknown>;
/**
 * @summary Create a quote
 */
export declare const useCreateQuote: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createQuote>>, TError, {
        data: BodyType<CreateQuoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createQuote>>, TError, {
    data: BodyType<CreateQuoteBody>;
}, TContext>;
/**
 * @summary Get a quote
 */
export declare const getGetQuoteUrl: (id: number) => string;
export declare const getQuote: (id: number, options?: RequestInit) => Promise<Quote>;
export declare const getGetQuoteQueryKey: (id: number) => readonly [`/api/quotes/${number}`];
export declare const getGetQuoteQueryOptions: <TData = Awaited<ReturnType<typeof getQuote>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQuote>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQuote>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetQuoteQueryResult = NonNullable<Awaited<ReturnType<typeof getQuote>>>;
export type GetQuoteQueryError = ErrorType<void>;
/**
 * @summary Get a quote
 */
export declare function useGetQuote<TData = Awaited<ReturnType<typeof getQuote>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQuote>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a quote
 */
export declare const getUpdateQuoteUrl: (id: number) => string;
export declare const updateQuote: (id: number, updateQuoteBody: UpdateQuoteBody, options?: RequestInit) => Promise<Quote>;
export declare const getUpdateQuoteMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateQuote>>, TError, {
        id: number;
        data: BodyType<UpdateQuoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateQuote>>, TError, {
    id: number;
    data: BodyType<UpdateQuoteBody>;
}, TContext>;
export type UpdateQuoteMutationResult = NonNullable<Awaited<ReturnType<typeof updateQuote>>>;
export type UpdateQuoteMutationBody = BodyType<UpdateQuoteBody>;
export type UpdateQuoteMutationError = ErrorType<unknown>;
/**
 * @summary Update a quote
 */
export declare const useUpdateQuote: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateQuote>>, TError, {
        id: number;
        data: BodyType<UpdateQuoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateQuote>>, TError, {
    id: number;
    data: BodyType<UpdateQuoteBody>;
}, TContext>;
/**
 * @summary Delete a quote
 */
export declare const getDeleteQuoteUrl: (id: number) => string;
export declare const deleteQuote: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteQuoteMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteQuote>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteQuote>>, TError, {
    id: number;
}, TContext>;
export type DeleteQuoteMutationResult = NonNullable<Awaited<ReturnType<typeof deleteQuote>>>;
export type DeleteQuoteMutationError = ErrorType<unknown>;
/**
 * @summary Delete a quote
 */
export declare const useDeleteQuote: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteQuote>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteQuote>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Convert quote directly to invoice
 */
export declare const getConvertQuoteToInvoiceUrl: (id: number) => string;
export declare const convertQuoteToInvoice: (id: number, convertQuoteToInvoiceBody: ConvertQuoteToInvoiceBody, options?: RequestInit) => Promise<Invoice>;
export declare const getConvertQuoteToInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertQuoteToInvoice>>, TError, {
        id: number;
        data: BodyType<ConvertQuoteToInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof convertQuoteToInvoice>>, TError, {
    id: number;
    data: BodyType<ConvertQuoteToInvoiceBody>;
}, TContext>;
export type ConvertQuoteToInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof convertQuoteToInvoice>>>;
export type ConvertQuoteToInvoiceMutationBody = BodyType<ConvertQuoteToInvoiceBody>;
export type ConvertQuoteToInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Convert quote directly to invoice
 */
export declare const useConvertQuoteToInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertQuoteToInvoice>>, TError, {
        id: number;
        data: BodyType<ConvertQuoteToInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof convertQuoteToInvoice>>, TError, {
    id: number;
    data: BodyType<ConvertQuoteToInvoiceBody>;
}, TContext>;
/**
 * @summary List all estimates / order confirmations
 */
export declare const getListEstimatesUrl: () => string;
export declare const listEstimates: (options?: RequestInit) => Promise<Estimate[]>;
export declare const getListEstimatesQueryKey: () => readonly ["/api/estimates"];
export declare const getListEstimatesQueryOptions: <TData = Awaited<ReturnType<typeof listEstimates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEstimates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listEstimates>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListEstimatesQueryResult = NonNullable<Awaited<ReturnType<typeof listEstimates>>>;
export type ListEstimatesQueryError = ErrorType<unknown>;
/**
 * @summary List all estimates / order confirmations
 */
export declare function useListEstimates<TData = Awaited<ReturnType<typeof listEstimates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEstimates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create an estimate
 */
export declare const getCreateEstimateUrl: () => string;
export declare const createEstimate: (createEstimateBody: CreateEstimateBody, options?: RequestInit) => Promise<Estimate>;
export declare const getCreateEstimateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEstimate>>, TError, {
        data: BodyType<CreateEstimateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createEstimate>>, TError, {
    data: BodyType<CreateEstimateBody>;
}, TContext>;
export type CreateEstimateMutationResult = NonNullable<Awaited<ReturnType<typeof createEstimate>>>;
export type CreateEstimateMutationBody = BodyType<CreateEstimateBody>;
export type CreateEstimateMutationError = ErrorType<unknown>;
/**
 * @summary Create an estimate
 */
export declare const useCreateEstimate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEstimate>>, TError, {
        data: BodyType<CreateEstimateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createEstimate>>, TError, {
    data: BodyType<CreateEstimateBody>;
}, TContext>;
/**
 * @summary Get an estimate
 */
export declare const getGetEstimateUrl: (id: number) => string;
export declare const getEstimate: (id: number, options?: RequestInit) => Promise<Estimate>;
export declare const getGetEstimateQueryKey: (id: number) => readonly [`/api/estimates/${number}`];
export declare const getGetEstimateQueryOptions: <TData = Awaited<ReturnType<typeof getEstimate>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getEstimate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getEstimate>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetEstimateQueryResult = NonNullable<Awaited<ReturnType<typeof getEstimate>>>;
export type GetEstimateQueryError = ErrorType<void>;
/**
 * @summary Get an estimate
 */
export declare function useGetEstimate<TData = Awaited<ReturnType<typeof getEstimate>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getEstimate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update an estimate
 */
export declare const getUpdateEstimateUrl: (id: number) => string;
export declare const updateEstimate: (id: number, updateEstimateBody: UpdateEstimateBody, options?: RequestInit) => Promise<Estimate>;
export declare const getUpdateEstimateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEstimate>>, TError, {
        id: number;
        data: BodyType<UpdateEstimateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateEstimate>>, TError, {
    id: number;
    data: BodyType<UpdateEstimateBody>;
}, TContext>;
export type UpdateEstimateMutationResult = NonNullable<Awaited<ReturnType<typeof updateEstimate>>>;
export type UpdateEstimateMutationBody = BodyType<UpdateEstimateBody>;
export type UpdateEstimateMutationError = ErrorType<unknown>;
/**
 * @summary Update an estimate
 */
export declare const useUpdateEstimate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEstimate>>, TError, {
        id: number;
        data: BodyType<UpdateEstimateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateEstimate>>, TError, {
    id: number;
    data: BodyType<UpdateEstimateBody>;
}, TContext>;
/**
 * @summary Delete an estimate
 */
export declare const getDeleteEstimateUrl: (id: number) => string;
export declare const deleteEstimate: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteEstimateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteEstimate>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteEstimate>>, TError, {
    id: number;
}, TContext>;
export type DeleteEstimateMutationResult = NonNullable<Awaited<ReturnType<typeof deleteEstimate>>>;
export type DeleteEstimateMutationError = ErrorType<unknown>;
/**
 * @summary Delete an estimate
 */
export declare const useDeleteEstimate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteEstimate>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteEstimate>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Convert estimate to invoice
 */
export declare const getConvertEstimateToInvoiceUrl: (id: number) => string;
export declare const convertEstimateToInvoice: (id: number, options?: RequestInit) => Promise<Invoice>;
export declare const getConvertEstimateToInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertEstimateToInvoice>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof convertEstimateToInvoice>>, TError, {
    id: number;
}, TContext>;
export type ConvertEstimateToInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof convertEstimateToInvoice>>>;
export type ConvertEstimateToInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Convert estimate to invoice
 */
export declare const useConvertEstimateToInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertEstimateToInvoice>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof convertEstimateToInvoice>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all invoices
 */
export declare const getListInvoicesUrl: () => string;
export declare const listInvoices: (options?: RequestInit) => Promise<Invoice[]>;
export declare const getListInvoicesQueryKey: () => readonly ["/api/invoices"];
export declare const getListInvoicesQueryOptions: <TData = Awaited<ReturnType<typeof listInvoices>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listInvoices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listInvoices>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListInvoicesQueryResult = NonNullable<Awaited<ReturnType<typeof listInvoices>>>;
export type ListInvoicesQueryError = ErrorType<unknown>;
/**
 * @summary List all invoices
 */
export declare function useListInvoices<TData = Awaited<ReturnType<typeof listInvoices>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listInvoices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create an invoice
 */
export declare const getCreateInvoiceUrl: () => string;
export declare const createInvoice: (createInvoiceBody: CreateInvoiceBody, options?: RequestInit) => Promise<Invoice>;
export declare const getCreateInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createInvoice>>, TError, {
        data: BodyType<CreateInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createInvoice>>, TError, {
    data: BodyType<CreateInvoiceBody>;
}, TContext>;
export type CreateInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof createInvoice>>>;
export type CreateInvoiceMutationBody = BodyType<CreateInvoiceBody>;
export type CreateInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Create an invoice
 */
export declare const useCreateInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createInvoice>>, TError, {
        data: BodyType<CreateInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createInvoice>>, TError, {
    data: BodyType<CreateInvoiceBody>;
}, TContext>;
/**
 * @summary Get an invoice
 */
export declare const getGetInvoiceUrl: (id: number) => string;
export declare const getInvoice: (id: number, options?: RequestInit) => Promise<Invoice>;
export declare const getGetInvoiceQueryKey: (id: number) => readonly [`/api/invoices/${number}`];
export declare const getGetInvoiceQueryOptions: <TData = Awaited<ReturnType<typeof getInvoice>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInvoice>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getInvoice>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetInvoiceQueryResult = NonNullable<Awaited<ReturnType<typeof getInvoice>>>;
export type GetInvoiceQueryError = ErrorType<void>;
/**
 * @summary Get an invoice
 */
export declare function useGetInvoice<TData = Awaited<ReturnType<typeof getInvoice>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInvoice>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update an invoice
 */
export declare const getUpdateInvoiceUrl: (id: number) => string;
export declare const updateInvoice: (id: number, updateInvoiceBody: UpdateInvoiceBody, options?: RequestInit) => Promise<Invoice>;
export declare const getUpdateInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInvoice>>, TError, {
        id: number;
        data: BodyType<UpdateInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateInvoice>>, TError, {
    id: number;
    data: BodyType<UpdateInvoiceBody>;
}, TContext>;
export type UpdateInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof updateInvoice>>>;
export type UpdateInvoiceMutationBody = BodyType<UpdateInvoiceBody>;
export type UpdateInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Update an invoice
 */
export declare const useUpdateInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInvoice>>, TError, {
        id: number;
        data: BodyType<UpdateInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateInvoice>>, TError, {
    id: number;
    data: BodyType<UpdateInvoiceBody>;
}, TContext>;
/**
 * @summary Delete an invoice
 */
export declare const getDeleteInvoiceUrl: (id: number) => string;
export declare const deleteInvoice: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteInvoice>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteInvoice>>, TError, {
    id: number;
}, TContext>;
export type DeleteInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof deleteInvoice>>>;
export type DeleteInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Delete an invoice
 */
export declare const useDeleteInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteInvoice>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteInvoice>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Mark invoice as paid
 */
export declare const getPayInvoiceUrl: (id: number) => string;
export declare const payInvoice: (id: number, payInvoiceBody: PayInvoiceBody, options?: RequestInit) => Promise<Invoice>;
export declare const getPayInvoiceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payInvoice>>, TError, {
        id: number;
        data: BodyType<PayInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof payInvoice>>, TError, {
    id: number;
    data: BodyType<PayInvoiceBody>;
}, TContext>;
export type PayInvoiceMutationResult = NonNullable<Awaited<ReturnType<typeof payInvoice>>>;
export type PayInvoiceMutationBody = BodyType<PayInvoiceBody>;
export type PayInvoiceMutationError = ErrorType<unknown>;
/**
 * @summary Mark invoice as paid
 */
export declare const usePayInvoice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payInvoice>>, TError, {
        id: number;
        data: BodyType<PayInvoiceBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof payInvoice>>, TError, {
    id: number;
    data: BodyType<PayInvoiceBody>;
}, TContext>;
/**
 * @summary List all purchase orders
 */
export declare const getListPurchaseOrdersUrl: () => string;
export declare const listPurchaseOrders: (options?: RequestInit) => Promise<PurchaseOrder[]>;
export declare const getListPurchaseOrdersQueryKey: () => readonly ["/api/purchase-orders"];
export declare const getListPurchaseOrdersQueryOptions: <TData = Awaited<ReturnType<typeof listPurchaseOrders>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPurchaseOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPurchaseOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPurchaseOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof listPurchaseOrders>>>;
export type ListPurchaseOrdersQueryError = ErrorType<unknown>;
/**
 * @summary List all purchase orders
 */
export declare function useListPurchaseOrders<TData = Awaited<ReturnType<typeof listPurchaseOrders>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPurchaseOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a purchase order
 */
export declare const getCreatePurchaseOrderUrl: () => string;
export declare const createPurchaseOrder: (createPurchaseOrderBody: CreatePurchaseOrderBody, options?: RequestInit) => Promise<PurchaseOrder>;
export declare const getCreatePurchaseOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPurchaseOrder>>, TError, {
        data: BodyType<CreatePurchaseOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPurchaseOrder>>, TError, {
    data: BodyType<CreatePurchaseOrderBody>;
}, TContext>;
export type CreatePurchaseOrderMutationResult = NonNullable<Awaited<ReturnType<typeof createPurchaseOrder>>>;
export type CreatePurchaseOrderMutationBody = BodyType<CreatePurchaseOrderBody>;
export type CreatePurchaseOrderMutationError = ErrorType<unknown>;
/**
 * @summary Create a purchase order
 */
export declare const useCreatePurchaseOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPurchaseOrder>>, TError, {
        data: BodyType<CreatePurchaseOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPurchaseOrder>>, TError, {
    data: BodyType<CreatePurchaseOrderBody>;
}, TContext>;
/**
 * @summary Get a purchase order
 */
export declare const getGetPurchaseOrderUrl: (id: number) => string;
export declare const getPurchaseOrder: (id: number, options?: RequestInit) => Promise<PurchaseOrder>;
export declare const getGetPurchaseOrderQueryKey: (id: number) => readonly [`/api/purchase-orders/${number}`];
export declare const getGetPurchaseOrderQueryOptions: <TData = Awaited<ReturnType<typeof getPurchaseOrder>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPurchaseOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPurchaseOrder>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPurchaseOrderQueryResult = NonNullable<Awaited<ReturnType<typeof getPurchaseOrder>>>;
export type GetPurchaseOrderQueryError = ErrorType<void>;
/**
 * @summary Get a purchase order
 */
export declare function useGetPurchaseOrder<TData = Awaited<ReturnType<typeof getPurchaseOrder>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPurchaseOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a purchase order
 */
export declare const getUpdatePurchaseOrderUrl: (id: number) => string;
export declare const updatePurchaseOrder: (id: number, updatePurchaseOrderBody: UpdatePurchaseOrderBody, options?: RequestInit) => Promise<PurchaseOrder>;
export declare const getUpdatePurchaseOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePurchaseOrder>>, TError, {
        id: number;
        data: BodyType<UpdatePurchaseOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updatePurchaseOrder>>, TError, {
    id: number;
    data: BodyType<UpdatePurchaseOrderBody>;
}, TContext>;
export type UpdatePurchaseOrderMutationResult = NonNullable<Awaited<ReturnType<typeof updatePurchaseOrder>>>;
export type UpdatePurchaseOrderMutationBody = BodyType<UpdatePurchaseOrderBody>;
export type UpdatePurchaseOrderMutationError = ErrorType<unknown>;
/**
 * @summary Update a purchase order
 */
export declare const useUpdatePurchaseOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePurchaseOrder>>, TError, {
        id: number;
        data: BodyType<UpdatePurchaseOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updatePurchaseOrder>>, TError, {
    id: number;
    data: BodyType<UpdatePurchaseOrderBody>;
}, TContext>;
/**
 * @summary Delete a purchase order
 */
export declare const getDeletePurchaseOrderUrl: (id: number) => string;
export declare const deletePurchaseOrder: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeletePurchaseOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePurchaseOrder>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deletePurchaseOrder>>, TError, {
    id: number;
}, TContext>;
export type DeletePurchaseOrderMutationResult = NonNullable<Awaited<ReturnType<typeof deletePurchaseOrder>>>;
export type DeletePurchaseOrderMutationError = ErrorType<unknown>;
/**
 * @summary Delete a purchase order
 */
export declare const useDeletePurchaseOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePurchaseOrder>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deletePurchaseOrder>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Convert purchase order to bill
 */
export declare const getConvertPurchaseOrderToBillUrl: (id: number) => string;
export declare const convertPurchaseOrderToBill: (id: number, options?: RequestInit) => Promise<Bill>;
export declare const getConvertPurchaseOrderToBillMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertPurchaseOrderToBill>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof convertPurchaseOrderToBill>>, TError, {
    id: number;
}, TContext>;
export type ConvertPurchaseOrderToBillMutationResult = NonNullable<Awaited<ReturnType<typeof convertPurchaseOrderToBill>>>;
export type ConvertPurchaseOrderToBillMutationError = ErrorType<unknown>;
/**
 * @summary Convert purchase order to bill
 */
export declare const useConvertPurchaseOrderToBill: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof convertPurchaseOrderToBill>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof convertPurchaseOrderToBill>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all vendor bills
 */
export declare const getListBillsUrl: () => string;
export declare const listBills: (options?: RequestInit) => Promise<Bill[]>;
export declare const getListBillsQueryKey: () => readonly ["/api/bills"];
export declare const getListBillsQueryOptions: <TData = Awaited<ReturnType<typeof listBills>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBills>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBills>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBillsQueryResult = NonNullable<Awaited<ReturnType<typeof listBills>>>;
export type ListBillsQueryError = ErrorType<unknown>;
/**
 * @summary List all vendor bills
 */
export declare function useListBills<TData = Awaited<ReturnType<typeof listBills>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBills>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a vendor bill
 */
export declare const getCreateBillUrl: () => string;
export declare const createBill: (createBillBody: CreateBillBody, options?: RequestInit) => Promise<Bill>;
export declare const getCreateBillMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBill>>, TError, {
        data: BodyType<CreateBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBill>>, TError, {
    data: BodyType<CreateBillBody>;
}, TContext>;
export type CreateBillMutationResult = NonNullable<Awaited<ReturnType<typeof createBill>>>;
export type CreateBillMutationBody = BodyType<CreateBillBody>;
export type CreateBillMutationError = ErrorType<unknown>;
/**
 * @summary Create a vendor bill
 */
export declare const useCreateBill: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBill>>, TError, {
        data: BodyType<CreateBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBill>>, TError, {
    data: BodyType<CreateBillBody>;
}, TContext>;
/**
 * @summary Get a vendor bill
 */
export declare const getGetBillUrl: (id: number) => string;
export declare const getBill: (id: number, options?: RequestInit) => Promise<Bill>;
export declare const getGetBillQueryKey: (id: number) => readonly [`/api/bills/${number}`];
export declare const getGetBillQueryOptions: <TData = Awaited<ReturnType<typeof getBill>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBill>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBill>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBillQueryResult = NonNullable<Awaited<ReturnType<typeof getBill>>>;
export type GetBillQueryError = ErrorType<void>;
/**
 * @summary Get a vendor bill
 */
export declare function useGetBill<TData = Awaited<ReturnType<typeof getBill>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBill>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a vendor bill
 */
export declare const getUpdateBillUrl: (id: number) => string;
export declare const updateBill: (id: number, updateBillBody: UpdateBillBody, options?: RequestInit) => Promise<Bill>;
export declare const getUpdateBillMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBill>>, TError, {
        id: number;
        data: BodyType<UpdateBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateBill>>, TError, {
    id: number;
    data: BodyType<UpdateBillBody>;
}, TContext>;
export type UpdateBillMutationResult = NonNullable<Awaited<ReturnType<typeof updateBill>>>;
export type UpdateBillMutationBody = BodyType<UpdateBillBody>;
export type UpdateBillMutationError = ErrorType<unknown>;
/**
 * @summary Update a vendor bill
 */
export declare const useUpdateBill: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBill>>, TError, {
        id: number;
        data: BodyType<UpdateBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateBill>>, TError, {
    id: number;
    data: BodyType<UpdateBillBody>;
}, TContext>;
/**
 * @summary Delete a vendor bill
 */
export declare const getDeleteBillUrl: (id: number) => string;
export declare const deleteBill: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteBillMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBill>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteBill>>, TError, {
    id: number;
}, TContext>;
export type DeleteBillMutationResult = NonNullable<Awaited<ReturnType<typeof deleteBill>>>;
export type DeleteBillMutationError = ErrorType<unknown>;
/**
 * @summary Delete a vendor bill
 */
export declare const useDeleteBill: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBill>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteBill>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Mark bill as paid
 */
export declare const getPayBillUrl: (id: number) => string;
export declare const payBill: (id: number, payBillBody: PayBillBody, options?: RequestInit) => Promise<Bill>;
export declare const getPayBillMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payBill>>, TError, {
        id: number;
        data: BodyType<PayBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof payBill>>, TError, {
    id: number;
    data: BodyType<PayBillBody>;
}, TContext>;
export type PayBillMutationResult = NonNullable<Awaited<ReturnType<typeof payBill>>>;
export type PayBillMutationBody = BodyType<PayBillBody>;
export type PayBillMutationError = ErrorType<unknown>;
/**
 * @summary Mark bill as paid
 */
export declare const usePayBill: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payBill>>, TError, {
        id: number;
        data: BodyType<PayBillBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof payBill>>, TError, {
    id: number;
    data: BodyType<PayBillBody>;
}, TContext>;
/**
 * @summary List all inventory items
 */
export declare const getListInventoryUrl: () => string;
export declare const listInventory: (options?: RequestInit) => Promise<InventoryItem[]>;
export declare const getListInventoryQueryKey: () => readonly ["/api/inventory"];
export declare const getListInventoryQueryOptions: <TData = Awaited<ReturnType<typeof listInventory>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listInventory>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listInventory>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListInventoryQueryResult = NonNullable<Awaited<ReturnType<typeof listInventory>>>;
export type ListInventoryQueryError = ErrorType<unknown>;
/**
 * @summary List all inventory items
 */
export declare function useListInventory<TData = Awaited<ReturnType<typeof listInventory>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listInventory>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get an inventory item
 */
export declare const getGetInventoryItemUrl: (id: number) => string;
export declare const getInventoryItem: (id: number, options?: RequestInit) => Promise<InventoryItem>;
export declare const getGetInventoryItemQueryKey: (id: number) => readonly [`/api/inventory/${number}`];
export declare const getGetInventoryItemQueryOptions: <TData = Awaited<ReturnType<typeof getInventoryItem>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInventoryItem>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getInventoryItem>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetInventoryItemQueryResult = NonNullable<Awaited<ReturnType<typeof getInventoryItem>>>;
export type GetInventoryItemQueryError = ErrorType<void>;
/**
 * @summary Get an inventory item
 */
export declare function useGetInventoryItem<TData = Awaited<ReturnType<typeof getInventoryItem>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInventoryItem>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update an inventory item
 */
export declare const getUpdateInventoryItemUrl: (id: number) => string;
export declare const updateInventoryItem: (id: number, updateInventoryItemBody: UpdateInventoryItemBody, options?: RequestInit) => Promise<InventoryItem>;
export declare const getUpdateInventoryItemMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInventoryItem>>, TError, {
        id: number;
        data: BodyType<UpdateInventoryItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateInventoryItem>>, TError, {
    id: number;
    data: BodyType<UpdateInventoryItemBody>;
}, TContext>;
export type UpdateInventoryItemMutationResult = NonNullable<Awaited<ReturnType<typeof updateInventoryItem>>>;
export type UpdateInventoryItemMutationBody = BodyType<UpdateInventoryItemBody>;
export type UpdateInventoryItemMutationError = ErrorType<unknown>;
/**
 * @summary Update an inventory item
 */
export declare const useUpdateInventoryItem: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInventoryItem>>, TError, {
        id: number;
        data: BodyType<UpdateInventoryItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateInventoryItem>>, TError, {
    id: number;
    data: BodyType<UpdateInventoryItemBody>;
}, TContext>;
/**
 * @summary List all shipments
 */
export declare const getListShipmentsUrl: () => string;
export declare const listShipments: (options?: RequestInit) => Promise<Shipment[]>;
export declare const getListShipmentsQueryKey: () => readonly ["/api/shipments"];
export declare const getListShipmentsQueryOptions: <TData = Awaited<ReturnType<typeof listShipments>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listShipments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listShipments>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListShipmentsQueryResult = NonNullable<Awaited<ReturnType<typeof listShipments>>>;
export type ListShipmentsQueryError = ErrorType<unknown>;
/**
 * @summary List all shipments
 */
export declare function useListShipments<TData = Awaited<ReturnType<typeof listShipments>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listShipments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a shipment
 */
export declare const getCreateShipmentUrl: () => string;
export declare const createShipment: (createShipmentBody: CreateShipmentBody, options?: RequestInit) => Promise<Shipment>;
export declare const getCreateShipmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createShipment>>, TError, {
        data: BodyType<CreateShipmentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createShipment>>, TError, {
    data: BodyType<CreateShipmentBody>;
}, TContext>;
export type CreateShipmentMutationResult = NonNullable<Awaited<ReturnType<typeof createShipment>>>;
export type CreateShipmentMutationBody = BodyType<CreateShipmentBody>;
export type CreateShipmentMutationError = ErrorType<unknown>;
/**
 * @summary Create a shipment
 */
export declare const useCreateShipment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createShipment>>, TError, {
        data: BodyType<CreateShipmentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createShipment>>, TError, {
    data: BodyType<CreateShipmentBody>;
}, TContext>;
/**
 * @summary Get a shipment
 */
export declare const getGetShipmentUrl: (id: number) => string;
export declare const getShipment: (id: number, options?: RequestInit) => Promise<Shipment>;
export declare const getGetShipmentQueryKey: (id: number) => readonly [`/api/shipments/${number}`];
export declare const getGetShipmentQueryOptions: <TData = Awaited<ReturnType<typeof getShipment>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getShipment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getShipment>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetShipmentQueryResult = NonNullable<Awaited<ReturnType<typeof getShipment>>>;
export type GetShipmentQueryError = ErrorType<void>;
/**
 * @summary Get a shipment
 */
export declare function useGetShipment<TData = Awaited<ReturnType<typeof getShipment>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getShipment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a shipment
 */
export declare const getUpdateShipmentUrl: (id: number) => string;
export declare const updateShipment: (id: number, updateShipmentBody: UpdateShipmentBody, options?: RequestInit) => Promise<Shipment>;
export declare const getUpdateShipmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateShipment>>, TError, {
        id: number;
        data: BodyType<UpdateShipmentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateShipment>>, TError, {
    id: number;
    data: BodyType<UpdateShipmentBody>;
}, TContext>;
export type UpdateShipmentMutationResult = NonNullable<Awaited<ReturnType<typeof updateShipment>>>;
export type UpdateShipmentMutationBody = BodyType<UpdateShipmentBody>;
export type UpdateShipmentMutationError = ErrorType<unknown>;
/**
 * @summary Update a shipment
 */
export declare const useUpdateShipment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateShipment>>, TError, {
        id: number;
        data: BodyType<UpdateShipmentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateShipment>>, TError, {
    id: number;
    data: BodyType<UpdateShipmentBody>;
}, TContext>;
/**
 * @summary List all tax rates
 */
export declare const getListTaxRatesUrl: () => string;
export declare const listTaxRates: (options?: RequestInit) => Promise<TaxRate[]>;
export declare const getListTaxRatesQueryKey: () => readonly ["/api/tax-rates"];
export declare const getListTaxRatesQueryOptions: <TData = Awaited<ReturnType<typeof listTaxRates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTaxRates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listTaxRates>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListTaxRatesQueryResult = NonNullable<Awaited<ReturnType<typeof listTaxRates>>>;
export type ListTaxRatesQueryError = ErrorType<unknown>;
/**
 * @summary List all tax rates
 */
export declare function useListTaxRates<TData = Awaited<ReturnType<typeof listTaxRates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTaxRates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a tax rate
 */
export declare const getCreateTaxRateUrl: () => string;
export declare const createTaxRate: (createTaxRateBody: CreateTaxRateBody, options?: RequestInit) => Promise<TaxRate>;
export declare const getCreateTaxRateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTaxRate>>, TError, {
        data: BodyType<CreateTaxRateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createTaxRate>>, TError, {
    data: BodyType<CreateTaxRateBody>;
}, TContext>;
export type CreateTaxRateMutationResult = NonNullable<Awaited<ReturnType<typeof createTaxRate>>>;
export type CreateTaxRateMutationBody = BodyType<CreateTaxRateBody>;
export type CreateTaxRateMutationError = ErrorType<unknown>;
/**
 * @summary Create a tax rate
 */
export declare const useCreateTaxRate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTaxRate>>, TError, {
        data: BodyType<CreateTaxRateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createTaxRate>>, TError, {
    data: BodyType<CreateTaxRateBody>;
}, TContext>;
/**
 * @summary Get a tax rate
 */
export declare const getGetTaxRateUrl: (id: number) => string;
export declare const getTaxRate: (id: number, options?: RequestInit) => Promise<TaxRate>;
export declare const getGetTaxRateQueryKey: (id: number) => readonly [`/api/tax-rates/${number}`];
export declare const getGetTaxRateQueryOptions: <TData = Awaited<ReturnType<typeof getTaxRate>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTaxRate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTaxRate>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTaxRateQueryResult = NonNullable<Awaited<ReturnType<typeof getTaxRate>>>;
export type GetTaxRateQueryError = ErrorType<void>;
/**
 * @summary Get a tax rate
 */
export declare function useGetTaxRate<TData = Awaited<ReturnType<typeof getTaxRate>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTaxRate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a tax rate
 */
export declare const getUpdateTaxRateUrl: (id: number) => string;
export declare const updateTaxRate: (id: number, updateTaxRateBody: UpdateTaxRateBody, options?: RequestInit) => Promise<TaxRate>;
export declare const getUpdateTaxRateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateTaxRate>>, TError, {
        id: number;
        data: BodyType<UpdateTaxRateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateTaxRate>>, TError, {
    id: number;
    data: BodyType<UpdateTaxRateBody>;
}, TContext>;
export type UpdateTaxRateMutationResult = NonNullable<Awaited<ReturnType<typeof updateTaxRate>>>;
export type UpdateTaxRateMutationBody = BodyType<UpdateTaxRateBody>;
export type UpdateTaxRateMutationError = ErrorType<unknown>;
/**
 * @summary Update a tax rate
 */
export declare const useUpdateTaxRate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateTaxRate>>, TError, {
        id: number;
        data: BodyType<UpdateTaxRateBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateTaxRate>>, TError, {
    id: number;
    data: BodyType<UpdateTaxRateBody>;
}, TContext>;
/**
 * @summary Delete a tax rate
 */
export declare const getDeleteTaxRateUrl: (id: number) => string;
export declare const deleteTaxRate: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteTaxRateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteTaxRate>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteTaxRate>>, TError, {
    id: number;
}, TContext>;
export type DeleteTaxRateMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTaxRate>>>;
export type DeleteTaxRateMutationError = ErrorType<unknown>;
/**
 * @summary Delete a tax rate
 */
export declare const useDeleteTaxRate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteTaxRate>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteTaxRate>>, TError, {
    id: number;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map