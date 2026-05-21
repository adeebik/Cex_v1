export enum Side {
  SELL = 'Sell',
  BUY = "Buy",
  SHORT = "Short",
  LONG = 'Long'
}

export enum OrderStatus {
  OPEN = 'Open',
  FILLED = 'Filled',
  CANCELLED = 'Cancelled'
}

export enum FillType {
  MAKER = 'Maker',
  TAKER = 'Taker'
}

export enum OrderType {
  LIMIT = 'Limit',
  MARKET = 'Market'
}