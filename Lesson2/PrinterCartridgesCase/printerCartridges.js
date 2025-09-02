function order(quantity) {
    const cartridgePrice = 10;
    switch (true) {
        case (quantity < 5):
            throw new Error("Minimum order quantity is 5");
        case (quantity >= 100):
            return quantity * cartridgePrice * 0.8;
        default:
            return quantity * cartridgePrice;
    }
}

export { order };