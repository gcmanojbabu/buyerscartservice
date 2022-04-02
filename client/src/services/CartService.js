import httpClient from "helpers/http-common";

class CartService {

    async getCartList(request) {
        return await httpClient.post(
            "/product/getCart/",
            request,
        );
    }
}

export default new CartService()