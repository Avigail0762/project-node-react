import apiSlice from "../../app/apiSlice";

const basketApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        addProductToBasket: build.mutation({
            query:(productId)=>({
                url: `/basket/${productId}`,
                method: "POST" 
            }),
            providesTags: ["baskets"]
        }),
        getBasket: build.query({
            query:()=>({
                url:"basket"
            }),
            providesTags: ["baskets"]
        }),
        deleteProductFromBasket: build.mutation({
            query: (id) =>({
                url: `basket/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["baskets"]
        })
    })
})

export const {useAddProductToBasketMutation, useGetBasketQuery, useDeleteProductFromBasketMutation}  = basketApiSlice