
/**
 * Client
**/

import * as runtime from '@prisma/client/runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model PricingZone
 * 
 */
export type PricingZone = $Result.DefaultSelection<Prisma.$PricingZonePayload>
/**
 * Model ZoneArea
 * 
 */
export type ZoneArea = $Result.DefaultSelection<Prisma.$ZoneAreaPayload>
/**
 * Model ProductZonePrice
 * 
 */
export type ProductZonePrice = $Result.DefaultSelection<Prisma.$ProductZonePricePayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model StoreSettings
 * 
 */
export type StoreSettings = $Result.DefaultSelection<Prisma.$StoreSettingsPayload>
/**
 * Model PushSubscriber
 * 
 */
export type PushSubscriber = $Result.DefaultSelection<Prisma.$PushSubscriberPayload>
/**
 * Model PushNotification
 * 
 */
export type PushNotification = $Result.DefaultSelection<Prisma.$PushNotificationPayload>
/**
 * Model PromotionalCampaign
 * 
 */
export type PromotionalCampaign = $Result.DefaultSelection<Prisma.$PromotionalCampaignPayload>
/**
 * Model CampaignProduct
 * 
 */
export type CampaignProduct = $Result.DefaultSelection<Prisma.$CampaignProductPayload>
/**
 * Model CampaignAnalytics
 * 
 */
export type CampaignAnalytics = $Result.DefaultSelection<Prisma.$CampaignAnalyticsPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Products
 * const products = await prisma.product.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Products
   * const products = await prisma.product.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs>;

  /**
   * `prisma.pricingZone`: Exposes CRUD operations for the **PricingZone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PricingZones
    * const pricingZones = await prisma.pricingZone.findMany()
    * ```
    */
  get pricingZone(): Prisma.PricingZoneDelegate<ExtArgs>;

  /**
   * `prisma.zoneArea`: Exposes CRUD operations for the **ZoneArea** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ZoneAreas
    * const zoneAreas = await prisma.zoneArea.findMany()
    * ```
    */
  get zoneArea(): Prisma.ZoneAreaDelegate<ExtArgs>;

  /**
   * `prisma.productZonePrice`: Exposes CRUD operations for the **ProductZonePrice** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductZonePrices
    * const productZonePrices = await prisma.productZonePrice.findMany()
    * ```
    */
  get productZonePrice(): Prisma.ProductZonePriceDelegate<ExtArgs>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs>;

  /**
   * `prisma.storeSettings`: Exposes CRUD operations for the **StoreSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StoreSettings
    * const storeSettings = await prisma.storeSettings.findMany()
    * ```
    */
  get storeSettings(): Prisma.StoreSettingsDelegate<ExtArgs>;

  /**
   * `prisma.pushSubscriber`: Exposes CRUD operations for the **PushSubscriber** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PushSubscribers
    * const pushSubscribers = await prisma.pushSubscriber.findMany()
    * ```
    */
  get pushSubscriber(): Prisma.PushSubscriberDelegate<ExtArgs>;

  /**
   * `prisma.pushNotification`: Exposes CRUD operations for the **PushNotification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PushNotifications
    * const pushNotifications = await prisma.pushNotification.findMany()
    * ```
    */
  get pushNotification(): Prisma.PushNotificationDelegate<ExtArgs>;

  /**
   * `prisma.promotionalCampaign`: Exposes CRUD operations for the **PromotionalCampaign** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PromotionalCampaigns
    * const promotionalCampaigns = await prisma.promotionalCampaign.findMany()
    * ```
    */
  get promotionalCampaign(): Prisma.PromotionalCampaignDelegate<ExtArgs>;

  /**
   * `prisma.campaignProduct`: Exposes CRUD operations for the **CampaignProduct** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CampaignProducts
    * const campaignProducts = await prisma.campaignProduct.findMany()
    * ```
    */
  get campaignProduct(): Prisma.CampaignProductDelegate<ExtArgs>;

  /**
   * `prisma.campaignAnalytics`: Exposes CRUD operations for the **CampaignAnalytics** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CampaignAnalytics
    * const campaignAnalytics = await prisma.campaignAnalytics.findMany()
    * ```
    */
  get campaignAnalytics(): Prisma.CampaignAnalyticsDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Product: 'Product',
    PricingZone: 'PricingZone',
    ZoneArea: 'ZoneArea',
    ProductZonePrice: 'ProductZonePrice',
    Order: 'Order',
    StoreSettings: 'StoreSettings',
    PushSubscriber: 'PushSubscriber',
    PushNotification: 'PushNotification',
    PromotionalCampaign: 'PromotionalCampaign',
    CampaignProduct: 'CampaignProduct',
    CampaignAnalytics: 'CampaignAnalytics'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "product" | "pricingZone" | "zoneArea" | "productZonePrice" | "order" | "storeSettings" | "pushSubscriber" | "pushNotification" | "promotionalCampaign" | "campaignProduct" | "campaignAnalytics"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      PricingZone: {
        payload: Prisma.$PricingZonePayload<ExtArgs>
        fields: Prisma.PricingZoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PricingZoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PricingZoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          findFirst: {
            args: Prisma.PricingZoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PricingZoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          findMany: {
            args: Prisma.PricingZoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>[]
          }
          create: {
            args: Prisma.PricingZoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          createMany: {
            args: Prisma.PricingZoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PricingZoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          update: {
            args: Prisma.PricingZoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          deleteMany: {
            args: Prisma.PricingZoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PricingZoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PricingZoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingZonePayload>
          }
          aggregate: {
            args: Prisma.PricingZoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePricingZone>
          }
          groupBy: {
            args: Prisma.PricingZoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<PricingZoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.PricingZoneCountArgs<ExtArgs>
            result: $Utils.Optional<PricingZoneCountAggregateOutputType> | number
          }
        }
      }
      ZoneArea: {
        payload: Prisma.$ZoneAreaPayload<ExtArgs>
        fields: Prisma.ZoneAreaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ZoneAreaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ZoneAreaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          findFirst: {
            args: Prisma.ZoneAreaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ZoneAreaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          findMany: {
            args: Prisma.ZoneAreaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>[]
          }
          create: {
            args: Prisma.ZoneAreaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          createMany: {
            args: Prisma.ZoneAreaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ZoneAreaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          update: {
            args: Prisma.ZoneAreaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          deleteMany: {
            args: Prisma.ZoneAreaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ZoneAreaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ZoneAreaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZoneAreaPayload>
          }
          aggregate: {
            args: Prisma.ZoneAreaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateZoneArea>
          }
          groupBy: {
            args: Prisma.ZoneAreaGroupByArgs<ExtArgs>
            result: $Utils.Optional<ZoneAreaGroupByOutputType>[]
          }
          count: {
            args: Prisma.ZoneAreaCountArgs<ExtArgs>
            result: $Utils.Optional<ZoneAreaCountAggregateOutputType> | number
          }
        }
      }
      ProductZonePrice: {
        payload: Prisma.$ProductZonePricePayload<ExtArgs>
        fields: Prisma.ProductZonePriceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductZonePriceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductZonePriceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          findFirst: {
            args: Prisma.ProductZonePriceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductZonePriceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          findMany: {
            args: Prisma.ProductZonePriceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>[]
          }
          create: {
            args: Prisma.ProductZonePriceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          createMany: {
            args: Prisma.ProductZonePriceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ProductZonePriceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          update: {
            args: Prisma.ProductZonePriceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          deleteMany: {
            args: Prisma.ProductZonePriceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductZonePriceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProductZonePriceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductZonePricePayload>
          }
          aggregate: {
            args: Prisma.ProductZonePriceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductZonePrice>
          }
          groupBy: {
            args: Prisma.ProductZonePriceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductZonePriceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductZonePriceCountArgs<ExtArgs>
            result: $Utils.Optional<ProductZonePriceCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      StoreSettings: {
        payload: Prisma.$StoreSettingsPayload<ExtArgs>
        fields: Prisma.StoreSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StoreSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StoreSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          findFirst: {
            args: Prisma.StoreSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StoreSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          findMany: {
            args: Prisma.StoreSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>[]
          }
          create: {
            args: Prisma.StoreSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          createMany: {
            args: Prisma.StoreSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.StoreSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          update: {
            args: Prisma.StoreSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          deleteMany: {
            args: Prisma.StoreSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StoreSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.StoreSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StoreSettingsPayload>
          }
          aggregate: {
            args: Prisma.StoreSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStoreSettings>
          }
          groupBy: {
            args: Prisma.StoreSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<StoreSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.StoreSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<StoreSettingsCountAggregateOutputType> | number
          }
        }
      }
      PushSubscriber: {
        payload: Prisma.$PushSubscriberPayload<ExtArgs>
        fields: Prisma.PushSubscriberFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PushSubscriberFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PushSubscriberFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          findFirst: {
            args: Prisma.PushSubscriberFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PushSubscriberFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          findMany: {
            args: Prisma.PushSubscriberFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>[]
          }
          create: {
            args: Prisma.PushSubscriberCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          createMany: {
            args: Prisma.PushSubscriberCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PushSubscriberDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          update: {
            args: Prisma.PushSubscriberUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          deleteMany: {
            args: Prisma.PushSubscriberDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PushSubscriberUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PushSubscriberUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushSubscriberPayload>
          }
          aggregate: {
            args: Prisma.PushSubscriberAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePushSubscriber>
          }
          groupBy: {
            args: Prisma.PushSubscriberGroupByArgs<ExtArgs>
            result: $Utils.Optional<PushSubscriberGroupByOutputType>[]
          }
          count: {
            args: Prisma.PushSubscriberCountArgs<ExtArgs>
            result: $Utils.Optional<PushSubscriberCountAggregateOutputType> | number
          }
        }
      }
      PushNotification: {
        payload: Prisma.$PushNotificationPayload<ExtArgs>
        fields: Prisma.PushNotificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PushNotificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PushNotificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          findFirst: {
            args: Prisma.PushNotificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PushNotificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          findMany: {
            args: Prisma.PushNotificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>[]
          }
          create: {
            args: Prisma.PushNotificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          createMany: {
            args: Prisma.PushNotificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PushNotificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          update: {
            args: Prisma.PushNotificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          deleteMany: {
            args: Prisma.PushNotificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PushNotificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PushNotificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PushNotificationPayload>
          }
          aggregate: {
            args: Prisma.PushNotificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePushNotification>
          }
          groupBy: {
            args: Prisma.PushNotificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<PushNotificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.PushNotificationCountArgs<ExtArgs>
            result: $Utils.Optional<PushNotificationCountAggregateOutputType> | number
          }
        }
      }
      PromotionalCampaign: {
        payload: Prisma.$PromotionalCampaignPayload<ExtArgs>
        fields: Prisma.PromotionalCampaignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromotionalCampaignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromotionalCampaignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          findFirst: {
            args: Prisma.PromotionalCampaignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromotionalCampaignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          findMany: {
            args: Prisma.PromotionalCampaignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>[]
          }
          create: {
            args: Prisma.PromotionalCampaignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          createMany: {
            args: Prisma.PromotionalCampaignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PromotionalCampaignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          update: {
            args: Prisma.PromotionalCampaignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          deleteMany: {
            args: Prisma.PromotionalCampaignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromotionalCampaignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PromotionalCampaignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionalCampaignPayload>
          }
          aggregate: {
            args: Prisma.PromotionalCampaignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromotionalCampaign>
          }
          groupBy: {
            args: Prisma.PromotionalCampaignGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromotionalCampaignGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromotionalCampaignCountArgs<ExtArgs>
            result: $Utils.Optional<PromotionalCampaignCountAggregateOutputType> | number
          }
        }
      }
      CampaignProduct: {
        payload: Prisma.$CampaignProductPayload<ExtArgs>
        fields: Prisma.CampaignProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CampaignProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CampaignProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          findFirst: {
            args: Prisma.CampaignProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CampaignProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          findMany: {
            args: Prisma.CampaignProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>[]
          }
          create: {
            args: Prisma.CampaignProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          createMany: {
            args: Prisma.CampaignProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CampaignProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          update: {
            args: Prisma.CampaignProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          deleteMany: {
            args: Prisma.CampaignProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CampaignProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CampaignProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignProductPayload>
          }
          aggregate: {
            args: Prisma.CampaignProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCampaignProduct>
          }
          groupBy: {
            args: Prisma.CampaignProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<CampaignProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.CampaignProductCountArgs<ExtArgs>
            result: $Utils.Optional<CampaignProductCountAggregateOutputType> | number
          }
        }
      }
      CampaignAnalytics: {
        payload: Prisma.$CampaignAnalyticsPayload<ExtArgs>
        fields: Prisma.CampaignAnalyticsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CampaignAnalyticsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CampaignAnalyticsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          findFirst: {
            args: Prisma.CampaignAnalyticsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CampaignAnalyticsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          findMany: {
            args: Prisma.CampaignAnalyticsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>[]
          }
          create: {
            args: Prisma.CampaignAnalyticsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          createMany: {
            args: Prisma.CampaignAnalyticsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CampaignAnalyticsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          update: {
            args: Prisma.CampaignAnalyticsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          deleteMany: {
            args: Prisma.CampaignAnalyticsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CampaignAnalyticsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CampaignAnalyticsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampaignAnalyticsPayload>
          }
          aggregate: {
            args: Prisma.CampaignAnalyticsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCampaignAnalytics>
          }
          groupBy: {
            args: Prisma.CampaignAnalyticsGroupByArgs<ExtArgs>
            result: $Utils.Optional<CampaignAnalyticsGroupByOutputType>[]
          }
          count: {
            args: Prisma.CampaignAnalyticsCountArgs<ExtArgs>
            result: $Utils.Optional<CampaignAnalyticsCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    zonePrices: number
    campaigns: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zonePrices?: boolean | ProductCountOutputTypeCountZonePricesArgs
    campaigns?: boolean | ProductCountOutputTypeCountCampaignsArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountZonePricesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductZonePriceWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampaignProductWhereInput
  }


  /**
   * Count Type PricingZoneCountOutputType
   */

  export type PricingZoneCountOutputType = {
    areas: number
    prices: number
  }

  export type PricingZoneCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    areas?: boolean | PricingZoneCountOutputTypeCountAreasArgs
    prices?: boolean | PricingZoneCountOutputTypeCountPricesArgs
  }

  // Custom InputTypes
  /**
   * PricingZoneCountOutputType without action
   */
  export type PricingZoneCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZoneCountOutputType
     */
    select?: PricingZoneCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PricingZoneCountOutputType without action
   */
  export type PricingZoneCountOutputTypeCountAreasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneAreaWhereInput
  }

  /**
   * PricingZoneCountOutputType without action
   */
  export type PricingZoneCountOutputTypeCountPricesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductZonePriceWhereInput
  }


  /**
   * Count Type PromotionalCampaignCountOutputType
   */

  export type PromotionalCampaignCountOutputType = {
    products: number
    analytics: number
  }

  export type PromotionalCampaignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | PromotionalCampaignCountOutputTypeCountProductsArgs
    analytics?: boolean | PromotionalCampaignCountOutputTypeCountAnalyticsArgs
  }

  // Custom InputTypes
  /**
   * PromotionalCampaignCountOutputType without action
   */
  export type PromotionalCampaignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaignCountOutputType
     */
    select?: PromotionalCampaignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PromotionalCampaignCountOutputType without action
   */
  export type PromotionalCampaignCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampaignProductWhereInput
  }

  /**
   * PromotionalCampaignCountOutputType without action
   */
  export type PromotionalCampaignCountOutputTypeCountAnalyticsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampaignAnalyticsWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    id: number | null
    basePrice: number | null
    comboPrice: number | null
    sortOrder: number | null
  }

  export type ProductSumAggregateOutputType = {
    id: number | null
    basePrice: number | null
    comboPrice: number | null
    sortOrder: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: number | null
    name: string | null
    category: string | null
    tagline: string | null
    basePrice: number | null
    unit: string | null
    image: string | null
    badge: string | null
    comboPrice: number | null
    comboLabel: string | null
    cakeSizes: string | null
    packetSizes: string | null
    isAvailable: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: number | null
    name: string | null
    category: string | null
    tagline: string | null
    basePrice: number | null
    unit: string | null
    image: string | null
    badge: string | null
    comboPrice: number | null
    comboLabel: string | null
    cakeSizes: string | null
    packetSizes: string | null
    isAvailable: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    name: number
    category: number
    tagline: number
    basePrice: number
    unit: number
    image: number
    badge: number
    comboPrice: number
    comboLabel: number
    cakeSizes: number
    packetSizes: number
    packetPrices: number
    isAvailable: number
    sortOrder: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    id?: true
    basePrice?: true
    comboPrice?: true
    sortOrder?: true
  }

  export type ProductSumAggregateInputType = {
    id?: true
    basePrice?: true
    comboPrice?: true
    sortOrder?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    tagline?: true
    basePrice?: true
    unit?: true
    image?: true
    badge?: true
    comboPrice?: true
    comboLabel?: true
    cakeSizes?: true
    packetSizes?: true
    isAvailable?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    tagline?: true
    basePrice?: true
    unit?: true
    image?: true
    badge?: true
    comboPrice?: true
    comboLabel?: true
    cakeSizes?: true
    packetSizes?: true
    isAvailable?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    tagline?: true
    basePrice?: true
    unit?: true
    image?: true
    badge?: true
    comboPrice?: true
    comboLabel?: true
    cakeSizes?: true
    packetSizes?: true
    packetPrices?: true
    isAvailable?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: number
    name: string
    category: string
    tagline: string | null
    basePrice: number
    unit: string
    image: string
    badge: string | null
    comboPrice: number | null
    comboLabel: string | null
    cakeSizes: string | null
    packetSizes: string | null
    packetPrices: JsonValue | null
    isAvailable: boolean
    sortOrder: number
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    tagline?: boolean
    basePrice?: boolean
    unit?: boolean
    image?: boolean
    badge?: boolean
    comboPrice?: boolean
    comboLabel?: boolean
    cakeSizes?: boolean
    packetSizes?: boolean
    packetPrices?: boolean
    isAvailable?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zonePrices?: boolean | Product$zonePricesArgs<ExtArgs>
    campaigns?: boolean | Product$campaignsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>


  export type ProductSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    tagline?: boolean
    basePrice?: boolean
    unit?: boolean
    image?: boolean
    badge?: boolean
    comboPrice?: boolean
    comboLabel?: boolean
    cakeSizes?: boolean
    packetSizes?: boolean
    packetPrices?: boolean
    isAvailable?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zonePrices?: boolean | Product$zonePricesArgs<ExtArgs>
    campaigns?: boolean | Product$campaignsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      zonePrices: Prisma.$ProductZonePricePayload<ExtArgs>[]
      campaigns: Prisma.$CampaignProductPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      category: string
      tagline: string | null
      basePrice: number
      unit: string
      image: string
      badge: string | null
      comboPrice: number | null
      comboLabel: string | null
      cakeSizes: string | null
      packetSizes: string | null
      packetPrices: Prisma.JsonValue | null
      isAvailable: boolean
      sortOrder: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zonePrices<T extends Product$zonePricesArgs<ExtArgs> = {}>(args?: Subset<T, Product$zonePricesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findMany"> | Null>
    campaigns<T extends Product$campaignsArgs<ExtArgs> = {}>(args?: Subset<T, Product$campaignsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */ 
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'Int'>
    readonly name: FieldRef<"Product", 'String'>
    readonly category: FieldRef<"Product", 'String'>
    readonly tagline: FieldRef<"Product", 'String'>
    readonly basePrice: FieldRef<"Product", 'Float'>
    readonly unit: FieldRef<"Product", 'String'>
    readonly image: FieldRef<"Product", 'String'>
    readonly badge: FieldRef<"Product", 'String'>
    readonly comboPrice: FieldRef<"Product", 'Float'>
    readonly comboLabel: FieldRef<"Product", 'String'>
    readonly cakeSizes: FieldRef<"Product", 'String'>
    readonly packetSizes: FieldRef<"Product", 'String'>
    readonly packetPrices: FieldRef<"Product", 'Json'>
    readonly isAvailable: FieldRef<"Product", 'Boolean'>
    readonly sortOrder: FieldRef<"Product", 'Int'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
  }

  /**
   * Product.zonePrices
   */
  export type Product$zonePricesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    where?: ProductZonePriceWhereInput
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    cursor?: ProductZonePriceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductZonePriceScalarFieldEnum | ProductZonePriceScalarFieldEnum[]
  }

  /**
   * Product.campaigns
   */
  export type Product$campaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    where?: CampaignProductWhereInput
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    cursor?: CampaignProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CampaignProductScalarFieldEnum | CampaignProductScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model PricingZone
   */

  export type AggregatePricingZone = {
    _count: PricingZoneCountAggregateOutputType | null
    _avg: PricingZoneAvgAggregateOutputType | null
    _sum: PricingZoneSumAggregateOutputType | null
    _min: PricingZoneMinAggregateOutputType | null
    _max: PricingZoneMaxAggregateOutputType | null
  }

  export type PricingZoneAvgAggregateOutputType = {
    id: number | null
  }

  export type PricingZoneSumAggregateOutputType = {
    id: number | null
  }

  export type PricingZoneMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PricingZoneMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PricingZoneCountAggregateOutputType = {
    id: number
    code: number
    name: number
    description: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PricingZoneAvgAggregateInputType = {
    id?: true
  }

  export type PricingZoneSumAggregateInputType = {
    id?: true
  }

  export type PricingZoneMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PricingZoneMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PricingZoneCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PricingZoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingZone to aggregate.
     */
    where?: PricingZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingZones to fetch.
     */
    orderBy?: PricingZoneOrderByWithRelationInput | PricingZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PricingZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingZones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingZones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PricingZones
    **/
    _count?: true | PricingZoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PricingZoneAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PricingZoneSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PricingZoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PricingZoneMaxAggregateInputType
  }

  export type GetPricingZoneAggregateType<T extends PricingZoneAggregateArgs> = {
        [P in keyof T & keyof AggregatePricingZone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePricingZone[P]>
      : GetScalarType<T[P], AggregatePricingZone[P]>
  }




  export type PricingZoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PricingZoneWhereInput
    orderBy?: PricingZoneOrderByWithAggregationInput | PricingZoneOrderByWithAggregationInput[]
    by: PricingZoneScalarFieldEnum[] | PricingZoneScalarFieldEnum
    having?: PricingZoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PricingZoneCountAggregateInputType | true
    _avg?: PricingZoneAvgAggregateInputType
    _sum?: PricingZoneSumAggregateInputType
    _min?: PricingZoneMinAggregateInputType
    _max?: PricingZoneMaxAggregateInputType
  }

  export type PricingZoneGroupByOutputType = {
    id: number
    code: string
    name: string
    description: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: PricingZoneCountAggregateOutputType | null
    _avg: PricingZoneAvgAggregateOutputType | null
    _sum: PricingZoneSumAggregateOutputType | null
    _min: PricingZoneMinAggregateOutputType | null
    _max: PricingZoneMaxAggregateOutputType | null
  }

  type GetPricingZoneGroupByPayload<T extends PricingZoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PricingZoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PricingZoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PricingZoneGroupByOutputType[P]>
            : GetScalarType<T[P], PricingZoneGroupByOutputType[P]>
        }
      >
    >


  export type PricingZoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    areas?: boolean | PricingZone$areasArgs<ExtArgs>
    prices?: boolean | PricingZone$pricesArgs<ExtArgs>
    _count?: boolean | PricingZoneCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pricingZone"]>


  export type PricingZoneSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PricingZoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    areas?: boolean | PricingZone$areasArgs<ExtArgs>
    prices?: boolean | PricingZone$pricesArgs<ExtArgs>
    _count?: boolean | PricingZoneCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $PricingZonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PricingZone"
    objects: {
      areas: Prisma.$ZoneAreaPayload<ExtArgs>[]
      prices: Prisma.$ProductZonePricePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      description: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["pricingZone"]>
    composites: {}
  }

  type PricingZoneGetPayload<S extends boolean | null | undefined | PricingZoneDefaultArgs> = $Result.GetResult<Prisma.$PricingZonePayload, S>

  type PricingZoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PricingZoneFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PricingZoneCountAggregateInputType | true
    }

  export interface PricingZoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PricingZone'], meta: { name: 'PricingZone' } }
    /**
     * Find zero or one PricingZone that matches the filter.
     * @param {PricingZoneFindUniqueArgs} args - Arguments to find a PricingZone
     * @example
     * // Get one PricingZone
     * const pricingZone = await prisma.pricingZone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PricingZoneFindUniqueArgs>(args: SelectSubset<T, PricingZoneFindUniqueArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PricingZone that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PricingZoneFindUniqueOrThrowArgs} args - Arguments to find a PricingZone
     * @example
     * // Get one PricingZone
     * const pricingZone = await prisma.pricingZone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PricingZoneFindUniqueOrThrowArgs>(args: SelectSubset<T, PricingZoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PricingZone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneFindFirstArgs} args - Arguments to find a PricingZone
     * @example
     * // Get one PricingZone
     * const pricingZone = await prisma.pricingZone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PricingZoneFindFirstArgs>(args?: SelectSubset<T, PricingZoneFindFirstArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PricingZone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneFindFirstOrThrowArgs} args - Arguments to find a PricingZone
     * @example
     * // Get one PricingZone
     * const pricingZone = await prisma.pricingZone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PricingZoneFindFirstOrThrowArgs>(args?: SelectSubset<T, PricingZoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PricingZones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PricingZones
     * const pricingZones = await prisma.pricingZone.findMany()
     * 
     * // Get first 10 PricingZones
     * const pricingZones = await prisma.pricingZone.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pricingZoneWithIdOnly = await prisma.pricingZone.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PricingZoneFindManyArgs>(args?: SelectSubset<T, PricingZoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PricingZone.
     * @param {PricingZoneCreateArgs} args - Arguments to create a PricingZone.
     * @example
     * // Create one PricingZone
     * const PricingZone = await prisma.pricingZone.create({
     *   data: {
     *     // ... data to create a PricingZone
     *   }
     * })
     * 
     */
    create<T extends PricingZoneCreateArgs>(args: SelectSubset<T, PricingZoneCreateArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PricingZones.
     * @param {PricingZoneCreateManyArgs} args - Arguments to create many PricingZones.
     * @example
     * // Create many PricingZones
     * const pricingZone = await prisma.pricingZone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PricingZoneCreateManyArgs>(args?: SelectSubset<T, PricingZoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PricingZone.
     * @param {PricingZoneDeleteArgs} args - Arguments to delete one PricingZone.
     * @example
     * // Delete one PricingZone
     * const PricingZone = await prisma.pricingZone.delete({
     *   where: {
     *     // ... filter to delete one PricingZone
     *   }
     * })
     * 
     */
    delete<T extends PricingZoneDeleteArgs>(args: SelectSubset<T, PricingZoneDeleteArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PricingZone.
     * @param {PricingZoneUpdateArgs} args - Arguments to update one PricingZone.
     * @example
     * // Update one PricingZone
     * const pricingZone = await prisma.pricingZone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PricingZoneUpdateArgs>(args: SelectSubset<T, PricingZoneUpdateArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PricingZones.
     * @param {PricingZoneDeleteManyArgs} args - Arguments to filter PricingZones to delete.
     * @example
     * // Delete a few PricingZones
     * const { count } = await prisma.pricingZone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PricingZoneDeleteManyArgs>(args?: SelectSubset<T, PricingZoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PricingZones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PricingZones
     * const pricingZone = await prisma.pricingZone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PricingZoneUpdateManyArgs>(args: SelectSubset<T, PricingZoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PricingZone.
     * @param {PricingZoneUpsertArgs} args - Arguments to update or create a PricingZone.
     * @example
     * // Update or create a PricingZone
     * const pricingZone = await prisma.pricingZone.upsert({
     *   create: {
     *     // ... data to create a PricingZone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PricingZone we want to update
     *   }
     * })
     */
    upsert<T extends PricingZoneUpsertArgs>(args: SelectSubset<T, PricingZoneUpsertArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PricingZones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneCountArgs} args - Arguments to filter PricingZones to count.
     * @example
     * // Count the number of PricingZones
     * const count = await prisma.pricingZone.count({
     *   where: {
     *     // ... the filter for the PricingZones we want to count
     *   }
     * })
    **/
    count<T extends PricingZoneCountArgs>(
      args?: Subset<T, PricingZoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PricingZoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PricingZone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PricingZoneAggregateArgs>(args: Subset<T, PricingZoneAggregateArgs>): Prisma.PrismaPromise<GetPricingZoneAggregateType<T>>

    /**
     * Group by PricingZone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingZoneGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PricingZoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PricingZoneGroupByArgs['orderBy'] }
        : { orderBy?: PricingZoneGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PricingZoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPricingZoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PricingZone model
   */
  readonly fields: PricingZoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PricingZone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PricingZoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    areas<T extends PricingZone$areasArgs<ExtArgs> = {}>(args?: Subset<T, PricingZone$areasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findMany"> | Null>
    prices<T extends PricingZone$pricesArgs<ExtArgs> = {}>(args?: Subset<T, PricingZone$pricesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PricingZone model
   */ 
  interface PricingZoneFieldRefs {
    readonly id: FieldRef<"PricingZone", 'Int'>
    readonly code: FieldRef<"PricingZone", 'String'>
    readonly name: FieldRef<"PricingZone", 'String'>
    readonly description: FieldRef<"PricingZone", 'String'>
    readonly isActive: FieldRef<"PricingZone", 'Boolean'>
    readonly createdAt: FieldRef<"PricingZone", 'DateTime'>
    readonly updatedAt: FieldRef<"PricingZone", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PricingZone findUnique
   */
  export type PricingZoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter, which PricingZone to fetch.
     */
    where: PricingZoneWhereUniqueInput
  }

  /**
   * PricingZone findUniqueOrThrow
   */
  export type PricingZoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter, which PricingZone to fetch.
     */
    where: PricingZoneWhereUniqueInput
  }

  /**
   * PricingZone findFirst
   */
  export type PricingZoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter, which PricingZone to fetch.
     */
    where?: PricingZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingZones to fetch.
     */
    orderBy?: PricingZoneOrderByWithRelationInput | PricingZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingZones.
     */
    cursor?: PricingZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingZones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingZones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingZones.
     */
    distinct?: PricingZoneScalarFieldEnum | PricingZoneScalarFieldEnum[]
  }

  /**
   * PricingZone findFirstOrThrow
   */
  export type PricingZoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter, which PricingZone to fetch.
     */
    where?: PricingZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingZones to fetch.
     */
    orderBy?: PricingZoneOrderByWithRelationInput | PricingZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingZones.
     */
    cursor?: PricingZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingZones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingZones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingZones.
     */
    distinct?: PricingZoneScalarFieldEnum | PricingZoneScalarFieldEnum[]
  }

  /**
   * PricingZone findMany
   */
  export type PricingZoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter, which PricingZones to fetch.
     */
    where?: PricingZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingZones to fetch.
     */
    orderBy?: PricingZoneOrderByWithRelationInput | PricingZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PricingZones.
     */
    cursor?: PricingZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingZones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingZones.
     */
    skip?: number
    distinct?: PricingZoneScalarFieldEnum | PricingZoneScalarFieldEnum[]
  }

  /**
   * PricingZone create
   */
  export type PricingZoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * The data needed to create a PricingZone.
     */
    data: XOR<PricingZoneCreateInput, PricingZoneUncheckedCreateInput>
  }

  /**
   * PricingZone createMany
   */
  export type PricingZoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PricingZones.
     */
    data: PricingZoneCreateManyInput | PricingZoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PricingZone update
   */
  export type PricingZoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * The data needed to update a PricingZone.
     */
    data: XOR<PricingZoneUpdateInput, PricingZoneUncheckedUpdateInput>
    /**
     * Choose, which PricingZone to update.
     */
    where: PricingZoneWhereUniqueInput
  }

  /**
   * PricingZone updateMany
   */
  export type PricingZoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PricingZones.
     */
    data: XOR<PricingZoneUpdateManyMutationInput, PricingZoneUncheckedUpdateManyInput>
    /**
     * Filter which PricingZones to update
     */
    where?: PricingZoneWhereInput
  }

  /**
   * PricingZone upsert
   */
  export type PricingZoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * The filter to search for the PricingZone to update in case it exists.
     */
    where: PricingZoneWhereUniqueInput
    /**
     * In case the PricingZone found by the `where` argument doesn't exist, create a new PricingZone with this data.
     */
    create: XOR<PricingZoneCreateInput, PricingZoneUncheckedCreateInput>
    /**
     * In case the PricingZone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PricingZoneUpdateInput, PricingZoneUncheckedUpdateInput>
  }

  /**
   * PricingZone delete
   */
  export type PricingZoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
    /**
     * Filter which PricingZone to delete.
     */
    where: PricingZoneWhereUniqueInput
  }

  /**
   * PricingZone deleteMany
   */
  export type PricingZoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingZones to delete
     */
    where?: PricingZoneWhereInput
  }

  /**
   * PricingZone.areas
   */
  export type PricingZone$areasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    where?: ZoneAreaWhereInput
    orderBy?: ZoneAreaOrderByWithRelationInput | ZoneAreaOrderByWithRelationInput[]
    cursor?: ZoneAreaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ZoneAreaScalarFieldEnum | ZoneAreaScalarFieldEnum[]
  }

  /**
   * PricingZone.prices
   */
  export type PricingZone$pricesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    where?: ProductZonePriceWhereInput
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    cursor?: ProductZonePriceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductZonePriceScalarFieldEnum | ProductZonePriceScalarFieldEnum[]
  }

  /**
   * PricingZone without action
   */
  export type PricingZoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingZone
     */
    select?: PricingZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingZoneInclude<ExtArgs> | null
  }


  /**
   * Model ZoneArea
   */

  export type AggregateZoneArea = {
    _count: ZoneAreaCountAggregateOutputType | null
    _avg: ZoneAreaAvgAggregateOutputType | null
    _sum: ZoneAreaSumAggregateOutputType | null
    _min: ZoneAreaMinAggregateOutputType | null
    _max: ZoneAreaMaxAggregateOutputType | null
  }

  export type ZoneAreaAvgAggregateOutputType = {
    id: number | null
    zoneId: number | null
  }

  export type ZoneAreaSumAggregateOutputType = {
    id: number | null
    zoneId: number | null
  }

  export type ZoneAreaMinAggregateOutputType = {
    id: number | null
    zoneId: number | null
    cityName: string | null
    districtName: string | null
    province: string | null
    geometryKey: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneAreaMaxAggregateOutputType = {
    id: number | null
    zoneId: number | null
    cityName: string | null
    districtName: string | null
    province: string | null
    geometryKey: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneAreaCountAggregateOutputType = {
    id: number
    zoneId: number
    cityName: number
    districtName: number
    province: number
    geometryKey: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ZoneAreaAvgAggregateInputType = {
    id?: true
    zoneId?: true
  }

  export type ZoneAreaSumAggregateInputType = {
    id?: true
    zoneId?: true
  }

  export type ZoneAreaMinAggregateInputType = {
    id?: true
    zoneId?: true
    cityName?: true
    districtName?: true
    province?: true
    geometryKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneAreaMaxAggregateInputType = {
    id?: true
    zoneId?: true
    cityName?: true
    districtName?: true
    province?: true
    geometryKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneAreaCountAggregateInputType = {
    id?: true
    zoneId?: true
    cityName?: true
    districtName?: true
    province?: true
    geometryKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ZoneAreaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ZoneArea to aggregate.
     */
    where?: ZoneAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ZoneAreas to fetch.
     */
    orderBy?: ZoneAreaOrderByWithRelationInput | ZoneAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ZoneAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ZoneAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ZoneAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ZoneAreas
    **/
    _count?: true | ZoneAreaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ZoneAreaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ZoneAreaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ZoneAreaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ZoneAreaMaxAggregateInputType
  }

  export type GetZoneAreaAggregateType<T extends ZoneAreaAggregateArgs> = {
        [P in keyof T & keyof AggregateZoneArea]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateZoneArea[P]>
      : GetScalarType<T[P], AggregateZoneArea[P]>
  }




  export type ZoneAreaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneAreaWhereInput
    orderBy?: ZoneAreaOrderByWithAggregationInput | ZoneAreaOrderByWithAggregationInput[]
    by: ZoneAreaScalarFieldEnum[] | ZoneAreaScalarFieldEnum
    having?: ZoneAreaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ZoneAreaCountAggregateInputType | true
    _avg?: ZoneAreaAvgAggregateInputType
    _sum?: ZoneAreaSumAggregateInputType
    _min?: ZoneAreaMinAggregateInputType
    _max?: ZoneAreaMaxAggregateInputType
  }

  export type ZoneAreaGroupByOutputType = {
    id: number
    zoneId: number
    cityName: string
    districtName: string | null
    province: string
    geometryKey: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ZoneAreaCountAggregateOutputType | null
    _avg: ZoneAreaAvgAggregateOutputType | null
    _sum: ZoneAreaSumAggregateOutputType | null
    _min: ZoneAreaMinAggregateOutputType | null
    _max: ZoneAreaMaxAggregateOutputType | null
  }

  type GetZoneAreaGroupByPayload<T extends ZoneAreaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ZoneAreaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ZoneAreaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ZoneAreaGroupByOutputType[P]>
            : GetScalarType<T[P], ZoneAreaGroupByOutputType[P]>
        }
      >
    >


  export type ZoneAreaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    cityName?: boolean
    districtName?: boolean
    province?: boolean
    geometryKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | PricingZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["zoneArea"]>


  export type ZoneAreaSelectScalar = {
    id?: boolean
    zoneId?: boolean
    cityName?: boolean
    districtName?: boolean
    province?: boolean
    geometryKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ZoneAreaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | PricingZoneDefaultArgs<ExtArgs>
  }

  export type $ZoneAreaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ZoneArea"
    objects: {
      zone: Prisma.$PricingZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      zoneId: number
      cityName: string
      districtName: string | null
      province: string
      geometryKey: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["zoneArea"]>
    composites: {}
  }

  type ZoneAreaGetPayload<S extends boolean | null | undefined | ZoneAreaDefaultArgs> = $Result.GetResult<Prisma.$ZoneAreaPayload, S>

  type ZoneAreaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ZoneAreaFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ZoneAreaCountAggregateInputType | true
    }

  export interface ZoneAreaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ZoneArea'], meta: { name: 'ZoneArea' } }
    /**
     * Find zero or one ZoneArea that matches the filter.
     * @param {ZoneAreaFindUniqueArgs} args - Arguments to find a ZoneArea
     * @example
     * // Get one ZoneArea
     * const zoneArea = await prisma.zoneArea.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ZoneAreaFindUniqueArgs>(args: SelectSubset<T, ZoneAreaFindUniqueArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ZoneArea that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ZoneAreaFindUniqueOrThrowArgs} args - Arguments to find a ZoneArea
     * @example
     * // Get one ZoneArea
     * const zoneArea = await prisma.zoneArea.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ZoneAreaFindUniqueOrThrowArgs>(args: SelectSubset<T, ZoneAreaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ZoneArea that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaFindFirstArgs} args - Arguments to find a ZoneArea
     * @example
     * // Get one ZoneArea
     * const zoneArea = await prisma.zoneArea.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ZoneAreaFindFirstArgs>(args?: SelectSubset<T, ZoneAreaFindFirstArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ZoneArea that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaFindFirstOrThrowArgs} args - Arguments to find a ZoneArea
     * @example
     * // Get one ZoneArea
     * const zoneArea = await prisma.zoneArea.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ZoneAreaFindFirstOrThrowArgs>(args?: SelectSubset<T, ZoneAreaFindFirstOrThrowArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ZoneAreas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ZoneAreas
     * const zoneAreas = await prisma.zoneArea.findMany()
     * 
     * // Get first 10 ZoneAreas
     * const zoneAreas = await prisma.zoneArea.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const zoneAreaWithIdOnly = await prisma.zoneArea.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ZoneAreaFindManyArgs>(args?: SelectSubset<T, ZoneAreaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ZoneArea.
     * @param {ZoneAreaCreateArgs} args - Arguments to create a ZoneArea.
     * @example
     * // Create one ZoneArea
     * const ZoneArea = await prisma.zoneArea.create({
     *   data: {
     *     // ... data to create a ZoneArea
     *   }
     * })
     * 
     */
    create<T extends ZoneAreaCreateArgs>(args: SelectSubset<T, ZoneAreaCreateArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ZoneAreas.
     * @param {ZoneAreaCreateManyArgs} args - Arguments to create many ZoneAreas.
     * @example
     * // Create many ZoneAreas
     * const zoneArea = await prisma.zoneArea.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ZoneAreaCreateManyArgs>(args?: SelectSubset<T, ZoneAreaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ZoneArea.
     * @param {ZoneAreaDeleteArgs} args - Arguments to delete one ZoneArea.
     * @example
     * // Delete one ZoneArea
     * const ZoneArea = await prisma.zoneArea.delete({
     *   where: {
     *     // ... filter to delete one ZoneArea
     *   }
     * })
     * 
     */
    delete<T extends ZoneAreaDeleteArgs>(args: SelectSubset<T, ZoneAreaDeleteArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ZoneArea.
     * @param {ZoneAreaUpdateArgs} args - Arguments to update one ZoneArea.
     * @example
     * // Update one ZoneArea
     * const zoneArea = await prisma.zoneArea.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ZoneAreaUpdateArgs>(args: SelectSubset<T, ZoneAreaUpdateArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ZoneAreas.
     * @param {ZoneAreaDeleteManyArgs} args - Arguments to filter ZoneAreas to delete.
     * @example
     * // Delete a few ZoneAreas
     * const { count } = await prisma.zoneArea.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ZoneAreaDeleteManyArgs>(args?: SelectSubset<T, ZoneAreaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ZoneAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ZoneAreas
     * const zoneArea = await prisma.zoneArea.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ZoneAreaUpdateManyArgs>(args: SelectSubset<T, ZoneAreaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ZoneArea.
     * @param {ZoneAreaUpsertArgs} args - Arguments to update or create a ZoneArea.
     * @example
     * // Update or create a ZoneArea
     * const zoneArea = await prisma.zoneArea.upsert({
     *   create: {
     *     // ... data to create a ZoneArea
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ZoneArea we want to update
     *   }
     * })
     */
    upsert<T extends ZoneAreaUpsertArgs>(args: SelectSubset<T, ZoneAreaUpsertArgs<ExtArgs>>): Prisma__ZoneAreaClient<$Result.GetResult<Prisma.$ZoneAreaPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ZoneAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaCountArgs} args - Arguments to filter ZoneAreas to count.
     * @example
     * // Count the number of ZoneAreas
     * const count = await prisma.zoneArea.count({
     *   where: {
     *     // ... the filter for the ZoneAreas we want to count
     *   }
     * })
    **/
    count<T extends ZoneAreaCountArgs>(
      args?: Subset<T, ZoneAreaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ZoneAreaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ZoneArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ZoneAreaAggregateArgs>(args: Subset<T, ZoneAreaAggregateArgs>): Prisma.PrismaPromise<GetZoneAreaAggregateType<T>>

    /**
     * Group by ZoneArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAreaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ZoneAreaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ZoneAreaGroupByArgs['orderBy'] }
        : { orderBy?: ZoneAreaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ZoneAreaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetZoneAreaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ZoneArea model
   */
  readonly fields: ZoneAreaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ZoneArea.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ZoneAreaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends PricingZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PricingZoneDefaultArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ZoneArea model
   */ 
  interface ZoneAreaFieldRefs {
    readonly id: FieldRef<"ZoneArea", 'Int'>
    readonly zoneId: FieldRef<"ZoneArea", 'Int'>
    readonly cityName: FieldRef<"ZoneArea", 'String'>
    readonly districtName: FieldRef<"ZoneArea", 'String'>
    readonly province: FieldRef<"ZoneArea", 'String'>
    readonly geometryKey: FieldRef<"ZoneArea", 'String'>
    readonly isActive: FieldRef<"ZoneArea", 'Boolean'>
    readonly createdAt: FieldRef<"ZoneArea", 'DateTime'>
    readonly updatedAt: FieldRef<"ZoneArea", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ZoneArea findUnique
   */
  export type ZoneAreaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter, which ZoneArea to fetch.
     */
    where: ZoneAreaWhereUniqueInput
  }

  /**
   * ZoneArea findUniqueOrThrow
   */
  export type ZoneAreaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter, which ZoneArea to fetch.
     */
    where: ZoneAreaWhereUniqueInput
  }

  /**
   * ZoneArea findFirst
   */
  export type ZoneAreaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter, which ZoneArea to fetch.
     */
    where?: ZoneAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ZoneAreas to fetch.
     */
    orderBy?: ZoneAreaOrderByWithRelationInput | ZoneAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ZoneAreas.
     */
    cursor?: ZoneAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ZoneAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ZoneAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ZoneAreas.
     */
    distinct?: ZoneAreaScalarFieldEnum | ZoneAreaScalarFieldEnum[]
  }

  /**
   * ZoneArea findFirstOrThrow
   */
  export type ZoneAreaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter, which ZoneArea to fetch.
     */
    where?: ZoneAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ZoneAreas to fetch.
     */
    orderBy?: ZoneAreaOrderByWithRelationInput | ZoneAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ZoneAreas.
     */
    cursor?: ZoneAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ZoneAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ZoneAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ZoneAreas.
     */
    distinct?: ZoneAreaScalarFieldEnum | ZoneAreaScalarFieldEnum[]
  }

  /**
   * ZoneArea findMany
   */
  export type ZoneAreaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter, which ZoneAreas to fetch.
     */
    where?: ZoneAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ZoneAreas to fetch.
     */
    orderBy?: ZoneAreaOrderByWithRelationInput | ZoneAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ZoneAreas.
     */
    cursor?: ZoneAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ZoneAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ZoneAreas.
     */
    skip?: number
    distinct?: ZoneAreaScalarFieldEnum | ZoneAreaScalarFieldEnum[]
  }

  /**
   * ZoneArea create
   */
  export type ZoneAreaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * The data needed to create a ZoneArea.
     */
    data: XOR<ZoneAreaCreateInput, ZoneAreaUncheckedCreateInput>
  }

  /**
   * ZoneArea createMany
   */
  export type ZoneAreaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ZoneAreas.
     */
    data: ZoneAreaCreateManyInput | ZoneAreaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ZoneArea update
   */
  export type ZoneAreaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * The data needed to update a ZoneArea.
     */
    data: XOR<ZoneAreaUpdateInput, ZoneAreaUncheckedUpdateInput>
    /**
     * Choose, which ZoneArea to update.
     */
    where: ZoneAreaWhereUniqueInput
  }

  /**
   * ZoneArea updateMany
   */
  export type ZoneAreaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ZoneAreas.
     */
    data: XOR<ZoneAreaUpdateManyMutationInput, ZoneAreaUncheckedUpdateManyInput>
    /**
     * Filter which ZoneAreas to update
     */
    where?: ZoneAreaWhereInput
  }

  /**
   * ZoneArea upsert
   */
  export type ZoneAreaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * The filter to search for the ZoneArea to update in case it exists.
     */
    where: ZoneAreaWhereUniqueInput
    /**
     * In case the ZoneArea found by the `where` argument doesn't exist, create a new ZoneArea with this data.
     */
    create: XOR<ZoneAreaCreateInput, ZoneAreaUncheckedCreateInput>
    /**
     * In case the ZoneArea was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ZoneAreaUpdateInput, ZoneAreaUncheckedUpdateInput>
  }

  /**
   * ZoneArea delete
   */
  export type ZoneAreaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
    /**
     * Filter which ZoneArea to delete.
     */
    where: ZoneAreaWhereUniqueInput
  }

  /**
   * ZoneArea deleteMany
   */
  export type ZoneAreaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ZoneAreas to delete
     */
    where?: ZoneAreaWhereInput
  }

  /**
   * ZoneArea without action
   */
  export type ZoneAreaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneArea
     */
    select?: ZoneAreaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneAreaInclude<ExtArgs> | null
  }


  /**
   * Model ProductZonePrice
   */

  export type AggregateProductZonePrice = {
    _count: ProductZonePriceCountAggregateOutputType | null
    _avg: ProductZonePriceAvgAggregateOutputType | null
    _sum: ProductZonePriceSumAggregateOutputType | null
    _min: ProductZonePriceMinAggregateOutputType | null
    _max: ProductZonePriceMaxAggregateOutputType | null
  }

  export type ProductZonePriceAvgAggregateOutputType = {
    id: number | null
    productId: number | null
    zoneId: number | null
    sellingPrice: number | null
    compareAtPrice: number | null
  }

  export type ProductZonePriceSumAggregateOutputType = {
    id: number | null
    productId: number | null
    zoneId: number | null
    sellingPrice: number | null
    compareAtPrice: number | null
  }

  export type ProductZonePriceMinAggregateOutputType = {
    id: number | null
    productId: number | null
    zoneId: number | null
    sellingPrice: number | null
    compareAtPrice: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductZonePriceMaxAggregateOutputType = {
    id: number | null
    productId: number | null
    zoneId: number | null
    sellingPrice: number | null
    compareAtPrice: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductZonePriceCountAggregateOutputType = {
    id: number
    productId: number
    zoneId: number
    sellingPrice: number
    compareAtPrice: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductZonePriceAvgAggregateInputType = {
    id?: true
    productId?: true
    zoneId?: true
    sellingPrice?: true
    compareAtPrice?: true
  }

  export type ProductZonePriceSumAggregateInputType = {
    id?: true
    productId?: true
    zoneId?: true
    sellingPrice?: true
    compareAtPrice?: true
  }

  export type ProductZonePriceMinAggregateInputType = {
    id?: true
    productId?: true
    zoneId?: true
    sellingPrice?: true
    compareAtPrice?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductZonePriceMaxAggregateInputType = {
    id?: true
    productId?: true
    zoneId?: true
    sellingPrice?: true
    compareAtPrice?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductZonePriceCountAggregateInputType = {
    id?: true
    productId?: true
    zoneId?: true
    sellingPrice?: true
    compareAtPrice?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductZonePriceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductZonePrice to aggregate.
     */
    where?: ProductZonePriceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductZonePrices to fetch.
     */
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductZonePriceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductZonePrices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductZonePrices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductZonePrices
    **/
    _count?: true | ProductZonePriceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductZonePriceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductZonePriceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductZonePriceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductZonePriceMaxAggregateInputType
  }

  export type GetProductZonePriceAggregateType<T extends ProductZonePriceAggregateArgs> = {
        [P in keyof T & keyof AggregateProductZonePrice]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductZonePrice[P]>
      : GetScalarType<T[P], AggregateProductZonePrice[P]>
  }




  export type ProductZonePriceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductZonePriceWhereInput
    orderBy?: ProductZonePriceOrderByWithAggregationInput | ProductZonePriceOrderByWithAggregationInput[]
    by: ProductZonePriceScalarFieldEnum[] | ProductZonePriceScalarFieldEnum
    having?: ProductZonePriceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductZonePriceCountAggregateInputType | true
    _avg?: ProductZonePriceAvgAggregateInputType
    _sum?: ProductZonePriceSumAggregateInputType
    _min?: ProductZonePriceMinAggregateInputType
    _max?: ProductZonePriceMaxAggregateInputType
  }

  export type ProductZonePriceGroupByOutputType = {
    id: number
    productId: number
    zoneId: number
    sellingPrice: number
    compareAtPrice: number | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ProductZonePriceCountAggregateOutputType | null
    _avg: ProductZonePriceAvgAggregateOutputType | null
    _sum: ProductZonePriceSumAggregateOutputType | null
    _min: ProductZonePriceMinAggregateOutputType | null
    _max: ProductZonePriceMaxAggregateOutputType | null
  }

  type GetProductZonePriceGroupByPayload<T extends ProductZonePriceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductZonePriceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductZonePriceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductZonePriceGroupByOutputType[P]>
            : GetScalarType<T[P], ProductZonePriceGroupByOutputType[P]>
        }
      >
    >


  export type ProductZonePriceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    zoneId?: boolean
    sellingPrice?: boolean
    compareAtPrice?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    zone?: boolean | PricingZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productZonePrice"]>


  export type ProductZonePriceSelectScalar = {
    id?: boolean
    productId?: boolean
    zoneId?: boolean
    sellingPrice?: boolean
    compareAtPrice?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductZonePriceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    zone?: boolean | PricingZoneDefaultArgs<ExtArgs>
  }

  export type $ProductZonePricePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductZonePrice"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      zone: Prisma.$PricingZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      productId: number
      zoneId: number
      sellingPrice: number
      compareAtPrice: number | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["productZonePrice"]>
    composites: {}
  }

  type ProductZonePriceGetPayload<S extends boolean | null | undefined | ProductZonePriceDefaultArgs> = $Result.GetResult<Prisma.$ProductZonePricePayload, S>

  type ProductZonePriceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProductZonePriceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProductZonePriceCountAggregateInputType | true
    }

  export interface ProductZonePriceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductZonePrice'], meta: { name: 'ProductZonePrice' } }
    /**
     * Find zero or one ProductZonePrice that matches the filter.
     * @param {ProductZonePriceFindUniqueArgs} args - Arguments to find a ProductZonePrice
     * @example
     * // Get one ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductZonePriceFindUniqueArgs>(args: SelectSubset<T, ProductZonePriceFindUniqueArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ProductZonePrice that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProductZonePriceFindUniqueOrThrowArgs} args - Arguments to find a ProductZonePrice
     * @example
     * // Get one ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductZonePriceFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductZonePriceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ProductZonePrice that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceFindFirstArgs} args - Arguments to find a ProductZonePrice
     * @example
     * // Get one ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductZonePriceFindFirstArgs>(args?: SelectSubset<T, ProductZonePriceFindFirstArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ProductZonePrice that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceFindFirstOrThrowArgs} args - Arguments to find a ProductZonePrice
     * @example
     * // Get one ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductZonePriceFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductZonePriceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ProductZonePrices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductZonePrices
     * const productZonePrices = await prisma.productZonePrice.findMany()
     * 
     * // Get first 10 ProductZonePrices
     * const productZonePrices = await prisma.productZonePrice.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productZonePriceWithIdOnly = await prisma.productZonePrice.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductZonePriceFindManyArgs>(args?: SelectSubset<T, ProductZonePriceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ProductZonePrice.
     * @param {ProductZonePriceCreateArgs} args - Arguments to create a ProductZonePrice.
     * @example
     * // Create one ProductZonePrice
     * const ProductZonePrice = await prisma.productZonePrice.create({
     *   data: {
     *     // ... data to create a ProductZonePrice
     *   }
     * })
     * 
     */
    create<T extends ProductZonePriceCreateArgs>(args: SelectSubset<T, ProductZonePriceCreateArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ProductZonePrices.
     * @param {ProductZonePriceCreateManyArgs} args - Arguments to create many ProductZonePrices.
     * @example
     * // Create many ProductZonePrices
     * const productZonePrice = await prisma.productZonePrice.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductZonePriceCreateManyArgs>(args?: SelectSubset<T, ProductZonePriceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ProductZonePrice.
     * @param {ProductZonePriceDeleteArgs} args - Arguments to delete one ProductZonePrice.
     * @example
     * // Delete one ProductZonePrice
     * const ProductZonePrice = await prisma.productZonePrice.delete({
     *   where: {
     *     // ... filter to delete one ProductZonePrice
     *   }
     * })
     * 
     */
    delete<T extends ProductZonePriceDeleteArgs>(args: SelectSubset<T, ProductZonePriceDeleteArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ProductZonePrice.
     * @param {ProductZonePriceUpdateArgs} args - Arguments to update one ProductZonePrice.
     * @example
     * // Update one ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductZonePriceUpdateArgs>(args: SelectSubset<T, ProductZonePriceUpdateArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ProductZonePrices.
     * @param {ProductZonePriceDeleteManyArgs} args - Arguments to filter ProductZonePrices to delete.
     * @example
     * // Delete a few ProductZonePrices
     * const { count } = await prisma.productZonePrice.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductZonePriceDeleteManyArgs>(args?: SelectSubset<T, ProductZonePriceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductZonePrices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductZonePrices
     * const productZonePrice = await prisma.productZonePrice.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductZonePriceUpdateManyArgs>(args: SelectSubset<T, ProductZonePriceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ProductZonePrice.
     * @param {ProductZonePriceUpsertArgs} args - Arguments to update or create a ProductZonePrice.
     * @example
     * // Update or create a ProductZonePrice
     * const productZonePrice = await prisma.productZonePrice.upsert({
     *   create: {
     *     // ... data to create a ProductZonePrice
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductZonePrice we want to update
     *   }
     * })
     */
    upsert<T extends ProductZonePriceUpsertArgs>(args: SelectSubset<T, ProductZonePriceUpsertArgs<ExtArgs>>): Prisma__ProductZonePriceClient<$Result.GetResult<Prisma.$ProductZonePricePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ProductZonePrices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceCountArgs} args - Arguments to filter ProductZonePrices to count.
     * @example
     * // Count the number of ProductZonePrices
     * const count = await prisma.productZonePrice.count({
     *   where: {
     *     // ... the filter for the ProductZonePrices we want to count
     *   }
     * })
    **/
    count<T extends ProductZonePriceCountArgs>(
      args?: Subset<T, ProductZonePriceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductZonePriceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductZonePrice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductZonePriceAggregateArgs>(args: Subset<T, ProductZonePriceAggregateArgs>): Prisma.PrismaPromise<GetProductZonePriceAggregateType<T>>

    /**
     * Group by ProductZonePrice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductZonePriceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductZonePriceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductZonePriceGroupByArgs['orderBy'] }
        : { orderBy?: ProductZonePriceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductZonePriceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductZonePriceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductZonePrice model
   */
  readonly fields: ProductZonePriceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductZonePrice.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductZonePriceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    zone<T extends PricingZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PricingZoneDefaultArgs<ExtArgs>>): Prisma__PricingZoneClient<$Result.GetResult<Prisma.$PricingZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductZonePrice model
   */ 
  interface ProductZonePriceFieldRefs {
    readonly id: FieldRef<"ProductZonePrice", 'Int'>
    readonly productId: FieldRef<"ProductZonePrice", 'Int'>
    readonly zoneId: FieldRef<"ProductZonePrice", 'Int'>
    readonly sellingPrice: FieldRef<"ProductZonePrice", 'Float'>
    readonly compareAtPrice: FieldRef<"ProductZonePrice", 'Float'>
    readonly isActive: FieldRef<"ProductZonePrice", 'Boolean'>
    readonly createdAt: FieldRef<"ProductZonePrice", 'DateTime'>
    readonly updatedAt: FieldRef<"ProductZonePrice", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductZonePrice findUnique
   */
  export type ProductZonePriceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter, which ProductZonePrice to fetch.
     */
    where: ProductZonePriceWhereUniqueInput
  }

  /**
   * ProductZonePrice findUniqueOrThrow
   */
  export type ProductZonePriceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter, which ProductZonePrice to fetch.
     */
    where: ProductZonePriceWhereUniqueInput
  }

  /**
   * ProductZonePrice findFirst
   */
  export type ProductZonePriceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter, which ProductZonePrice to fetch.
     */
    where?: ProductZonePriceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductZonePrices to fetch.
     */
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductZonePrices.
     */
    cursor?: ProductZonePriceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductZonePrices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductZonePrices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductZonePrices.
     */
    distinct?: ProductZonePriceScalarFieldEnum | ProductZonePriceScalarFieldEnum[]
  }

  /**
   * ProductZonePrice findFirstOrThrow
   */
  export type ProductZonePriceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter, which ProductZonePrice to fetch.
     */
    where?: ProductZonePriceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductZonePrices to fetch.
     */
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductZonePrices.
     */
    cursor?: ProductZonePriceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductZonePrices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductZonePrices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductZonePrices.
     */
    distinct?: ProductZonePriceScalarFieldEnum | ProductZonePriceScalarFieldEnum[]
  }

  /**
   * ProductZonePrice findMany
   */
  export type ProductZonePriceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter, which ProductZonePrices to fetch.
     */
    where?: ProductZonePriceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductZonePrices to fetch.
     */
    orderBy?: ProductZonePriceOrderByWithRelationInput | ProductZonePriceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductZonePrices.
     */
    cursor?: ProductZonePriceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductZonePrices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductZonePrices.
     */
    skip?: number
    distinct?: ProductZonePriceScalarFieldEnum | ProductZonePriceScalarFieldEnum[]
  }

  /**
   * ProductZonePrice create
   */
  export type ProductZonePriceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductZonePrice.
     */
    data: XOR<ProductZonePriceCreateInput, ProductZonePriceUncheckedCreateInput>
  }

  /**
   * ProductZonePrice createMany
   */
  export type ProductZonePriceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductZonePrices.
     */
    data: ProductZonePriceCreateManyInput | ProductZonePriceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductZonePrice update
   */
  export type ProductZonePriceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductZonePrice.
     */
    data: XOR<ProductZonePriceUpdateInput, ProductZonePriceUncheckedUpdateInput>
    /**
     * Choose, which ProductZonePrice to update.
     */
    where: ProductZonePriceWhereUniqueInput
  }

  /**
   * ProductZonePrice updateMany
   */
  export type ProductZonePriceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductZonePrices.
     */
    data: XOR<ProductZonePriceUpdateManyMutationInput, ProductZonePriceUncheckedUpdateManyInput>
    /**
     * Filter which ProductZonePrices to update
     */
    where?: ProductZonePriceWhereInput
  }

  /**
   * ProductZonePrice upsert
   */
  export type ProductZonePriceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductZonePrice to update in case it exists.
     */
    where: ProductZonePriceWhereUniqueInput
    /**
     * In case the ProductZonePrice found by the `where` argument doesn't exist, create a new ProductZonePrice with this data.
     */
    create: XOR<ProductZonePriceCreateInput, ProductZonePriceUncheckedCreateInput>
    /**
     * In case the ProductZonePrice was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductZonePriceUpdateInput, ProductZonePriceUncheckedUpdateInput>
  }

  /**
   * ProductZonePrice delete
   */
  export type ProductZonePriceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
    /**
     * Filter which ProductZonePrice to delete.
     */
    where: ProductZonePriceWhereUniqueInput
  }

  /**
   * ProductZonePrice deleteMany
   */
  export type ProductZonePriceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductZonePrices to delete
     */
    where?: ProductZonePriceWhereInput
  }

  /**
   * ProductZonePrice without action
   */
  export type ProductZonePriceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductZonePrice
     */
    select?: ProductZonePriceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductZonePriceInclude<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    id: number | null
    totalAmount: number | null
    deliveryFee: number | null
  }

  export type OrderSumAggregateOutputType = {
    id: number | null
    totalAmount: number | null
    deliveryFee: number | null
  }

  export type OrderMinAggregateOutputType = {
    id: number | null
    customerName: string | null
    customerPhone: string | null
    address: string | null
    deliveryCity: string | null
    zoneId: string | null
    totalAmount: number | null
    deliveryFee: number | null
    orderMode: string | null
    status: string | null
    notes: string | null
    createdAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: number | null
    customerName: string | null
    customerPhone: string | null
    address: string | null
    deliveryCity: string | null
    zoneId: string | null
    totalAmount: number | null
    deliveryFee: number | null
    orderMode: string | null
    status: string | null
    notes: string | null
    createdAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    customerName: number
    customerPhone: number
    address: number
    deliveryCity: number
    zoneId: number
    totalAmount: number
    deliveryFee: number
    orderMode: number
    status: number
    items: number
    notes: number
    createdAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    id?: true
    totalAmount?: true
    deliveryFee?: true
  }

  export type OrderSumAggregateInputType = {
    id?: true
    totalAmount?: true
    deliveryFee?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    customerName?: true
    customerPhone?: true
    address?: true
    deliveryCity?: true
    zoneId?: true
    totalAmount?: true
    deliveryFee?: true
    orderMode?: true
    status?: true
    notes?: true
    createdAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    customerName?: true
    customerPhone?: true
    address?: true
    deliveryCity?: true
    zoneId?: true
    totalAmount?: true
    deliveryFee?: true
    orderMode?: true
    status?: true
    notes?: true
    createdAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    customerName?: true
    customerPhone?: true
    address?: true
    deliveryCity?: true
    zoneId?: true
    totalAmount?: true
    deliveryFee?: true
    orderMode?: true
    status?: true
    items?: true
    notes?: true
    createdAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: number
    customerName: string
    customerPhone: string
    address: string
    deliveryCity: string | null
    zoneId: string | null
    totalAmount: number
    deliveryFee: number
    orderMode: string
    status: string
    items: JsonValue
    notes: string | null
    createdAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerName?: boolean
    customerPhone?: boolean
    address?: boolean
    deliveryCity?: boolean
    zoneId?: boolean
    totalAmount?: boolean
    deliveryFee?: boolean
    orderMode?: boolean
    status?: boolean
    items?: boolean
    notes?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>


  export type OrderSelectScalar = {
    id?: boolean
    customerName?: boolean
    customerPhone?: boolean
    address?: boolean
    deliveryCity?: boolean
    zoneId?: boolean
    totalAmount?: boolean
    deliveryFee?: boolean
    orderMode?: boolean
    status?: boolean
    items?: boolean
    notes?: boolean
    createdAt?: boolean
  }


  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      customerName: string
      customerPhone: string
      address: string
      deliveryCity: string | null
      zoneId: string | null
      totalAmount: number
      deliveryFee: number
      orderMode: string
      status: string
      items: Prisma.JsonValue
      notes: string | null
      createdAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order model
   */ 
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'Int'>
    readonly customerName: FieldRef<"Order", 'String'>
    readonly customerPhone: FieldRef<"Order", 'String'>
    readonly address: FieldRef<"Order", 'String'>
    readonly deliveryCity: FieldRef<"Order", 'String'>
    readonly zoneId: FieldRef<"Order", 'String'>
    readonly totalAmount: FieldRef<"Order", 'Float'>
    readonly deliveryFee: FieldRef<"Order", 'Float'>
    readonly orderMode: FieldRef<"Order", 'String'>
    readonly status: FieldRef<"Order", 'String'>
    readonly items: FieldRef<"Order", 'Json'>
    readonly notes: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
  }


  /**
   * Model StoreSettings
   */

  export type AggregateStoreSettings = {
    _count: StoreSettingsCountAggregateOutputType | null
    _avg: StoreSettingsAvgAggregateOutputType | null
    _sum: StoreSettingsSumAggregateOutputType | null
    _min: StoreSettingsMinAggregateOutputType | null
    _max: StoreSettingsMaxAggregateOutputType | null
  }

  export type StoreSettingsAvgAggregateOutputType = {
    id: number | null
    deliveryFee: number | null
    heroProductId: number | null
    mixMithaiPrice: number | null
  }

  export type StoreSettingsSumAggregateOutputType = {
    id: number | null
    deliveryFee: number | null
    heroProductId: number | null
    mixMithaiPrice: number | null
  }

  export type StoreSettingsMinAggregateOutputType = {
    id: number | null
    storeName: string | null
    phone: string | null
    secondaryPhone: string | null
    whatsappNumber: string | null
    email: string | null
    address: string | null
    openingHours: string | null
    facebookUrl: string | null
    instagramUrl: string | null
    tiktokUrl: string | null
    deliveryFee: number | null
    announcement: string | null
    heroBadge: string | null
    heroTitle: string | null
    heroSubtitle: string | null
    heroProductId: number | null
    logoUrl: string | null
    faviconUrl: string | null
    adminPassword: string | null
    prideBgImage: string | null
    heroDescription: string | null
    heroBadge1: string | null
    heroBadge2: string | null
    heroBadge3: string | null
    prideBadge: string | null
    prideTitle: string | null
    prideDescription: string | null
    prideButtonText: string | null
    prideSubtext: string | null
    prideRibbonHeading: string | null
    barfiHeroBadge: string | null
    barfiHeroTitle: string | null
    barfiHeroSubtitle: string | null
    barfiHeroDescription: string | null
    barfiHeroImage: string | null
    barfiHeroBgImage: string | null
    barfiSecretBadge: string | null
    barfiSecretTitle: string | null
    sweetsHeroBadge: string | null
    sweetsHeroTitle: string | null
    sweetsHeroSubtitle: string | null
    sweetsHeroBgImage: string | null
    bakeryHeroBadge: string | null
    bakeryHeroTitle: string | null
    bakeryHeroSubtitle: string | null
    bakeryHeroDescription: string | null
    bakeryHeroBgImage: string | null
    cakesHeroBadge: string | null
    cakesHeroTitle: string | null
    cakesHeroSubtitle: string | null
    cakesHeroBgImage: string | null
    fastfoodHeroBgImage: string | null
    contactHeroBadge: string | null
    contactHeroTitle: string | null
    contactHeroSubtitle: string | null
    footerDescription: string | null
    footerNavTitle: string | null
    footerDelicaciesTitle: string | null
    footerStoreTitle: string | null
    mixMithaiPrice: number | null
    updatedAt: Date | null
  }

  export type StoreSettingsMaxAggregateOutputType = {
    id: number | null
    storeName: string | null
    phone: string | null
    secondaryPhone: string | null
    whatsappNumber: string | null
    email: string | null
    address: string | null
    openingHours: string | null
    facebookUrl: string | null
    instagramUrl: string | null
    tiktokUrl: string | null
    deliveryFee: number | null
    announcement: string | null
    heroBadge: string | null
    heroTitle: string | null
    heroSubtitle: string | null
    heroProductId: number | null
    logoUrl: string | null
    faviconUrl: string | null
    adminPassword: string | null
    prideBgImage: string | null
    heroDescription: string | null
    heroBadge1: string | null
    heroBadge2: string | null
    heroBadge3: string | null
    prideBadge: string | null
    prideTitle: string | null
    prideDescription: string | null
    prideButtonText: string | null
    prideSubtext: string | null
    prideRibbonHeading: string | null
    barfiHeroBadge: string | null
    barfiHeroTitle: string | null
    barfiHeroSubtitle: string | null
    barfiHeroDescription: string | null
    barfiHeroImage: string | null
    barfiHeroBgImage: string | null
    barfiSecretBadge: string | null
    barfiSecretTitle: string | null
    sweetsHeroBadge: string | null
    sweetsHeroTitle: string | null
    sweetsHeroSubtitle: string | null
    sweetsHeroBgImage: string | null
    bakeryHeroBadge: string | null
    bakeryHeroTitle: string | null
    bakeryHeroSubtitle: string | null
    bakeryHeroDescription: string | null
    bakeryHeroBgImage: string | null
    cakesHeroBadge: string | null
    cakesHeroTitle: string | null
    cakesHeroSubtitle: string | null
    cakesHeroBgImage: string | null
    fastfoodHeroBgImage: string | null
    contactHeroBadge: string | null
    contactHeroTitle: string | null
    contactHeroSubtitle: string | null
    footerDescription: string | null
    footerNavTitle: string | null
    footerDelicaciesTitle: string | null
    footerStoreTitle: string | null
    mixMithaiPrice: number | null
    updatedAt: Date | null
  }

  export type StoreSettingsCountAggregateOutputType = {
    id: number
    storeName: number
    phone: number
    secondaryPhone: number
    whatsappNumber: number
    email: number
    address: number
    openingHours: number
    facebookUrl: number
    instagramUrl: number
    tiktokUrl: number
    deliveryFee: number
    announcement: number
    heroBadge: number
    heroTitle: number
    heroSubtitle: number
    heroProductId: number
    specialties: number
    logoUrl: number
    faviconUrl: number
    adminPassword: number
    fastfoodConfig: number
    prideBgImage: number
    heroDescription: number
    heroBadge1: number
    heroBadge2: number
    heroBadge3: number
    prideBadge: number
    prideTitle: number
    prideDescription: number
    prideButtonText: number
    prideSubtext: number
    prideRibbonHeading: number
    trustStats: number
    barfiHeroBadge: number
    barfiHeroTitle: number
    barfiHeroSubtitle: number
    barfiHeroDescription: number
    barfiHeroImage: number
    barfiHeroBgImage: number
    barfiSecretBadge: number
    barfiSecretTitle: number
    sweetsHeroBadge: number
    sweetsHeroTitle: number
    sweetsHeroSubtitle: number
    sweetsHeroBgImage: number
    bakeryHeroBadge: number
    bakeryHeroTitle: number
    bakeryHeroSubtitle: number
    bakeryHeroDescription: number
    bakeryHeroBgImage: number
    cakesHeroBadge: number
    cakesHeroTitle: number
    cakesHeroSubtitle: number
    cakesHeroBgImage: number
    fastfoodHeroBgImage: number
    contactHeroBadge: number
    contactHeroTitle: number
    contactHeroSubtitle: number
    footerDescription: number
    footerNavTitle: number
    footerDelicaciesTitle: number
    footerDelicacies: number
    footerStoreTitle: number
    categoryOrderMap: number
    mixMithaiPrice: number
    updatedAt: number
    _all: number
  }


  export type StoreSettingsAvgAggregateInputType = {
    id?: true
    deliveryFee?: true
    heroProductId?: true
    mixMithaiPrice?: true
  }

  export type StoreSettingsSumAggregateInputType = {
    id?: true
    deliveryFee?: true
    heroProductId?: true
    mixMithaiPrice?: true
  }

  export type StoreSettingsMinAggregateInputType = {
    id?: true
    storeName?: true
    phone?: true
    secondaryPhone?: true
    whatsappNumber?: true
    email?: true
    address?: true
    openingHours?: true
    facebookUrl?: true
    instagramUrl?: true
    tiktokUrl?: true
    deliveryFee?: true
    announcement?: true
    heroBadge?: true
    heroTitle?: true
    heroSubtitle?: true
    heroProductId?: true
    logoUrl?: true
    faviconUrl?: true
    adminPassword?: true
    prideBgImage?: true
    heroDescription?: true
    heroBadge1?: true
    heroBadge2?: true
    heroBadge3?: true
    prideBadge?: true
    prideTitle?: true
    prideDescription?: true
    prideButtonText?: true
    prideSubtext?: true
    prideRibbonHeading?: true
    barfiHeroBadge?: true
    barfiHeroTitle?: true
    barfiHeroSubtitle?: true
    barfiHeroDescription?: true
    barfiHeroImage?: true
    barfiHeroBgImage?: true
    barfiSecretBadge?: true
    barfiSecretTitle?: true
    sweetsHeroBadge?: true
    sweetsHeroTitle?: true
    sweetsHeroSubtitle?: true
    sweetsHeroBgImage?: true
    bakeryHeroBadge?: true
    bakeryHeroTitle?: true
    bakeryHeroSubtitle?: true
    bakeryHeroDescription?: true
    bakeryHeroBgImage?: true
    cakesHeroBadge?: true
    cakesHeroTitle?: true
    cakesHeroSubtitle?: true
    cakesHeroBgImage?: true
    fastfoodHeroBgImage?: true
    contactHeroBadge?: true
    contactHeroTitle?: true
    contactHeroSubtitle?: true
    footerDescription?: true
    footerNavTitle?: true
    footerDelicaciesTitle?: true
    footerStoreTitle?: true
    mixMithaiPrice?: true
    updatedAt?: true
  }

  export type StoreSettingsMaxAggregateInputType = {
    id?: true
    storeName?: true
    phone?: true
    secondaryPhone?: true
    whatsappNumber?: true
    email?: true
    address?: true
    openingHours?: true
    facebookUrl?: true
    instagramUrl?: true
    tiktokUrl?: true
    deliveryFee?: true
    announcement?: true
    heroBadge?: true
    heroTitle?: true
    heroSubtitle?: true
    heroProductId?: true
    logoUrl?: true
    faviconUrl?: true
    adminPassword?: true
    prideBgImage?: true
    heroDescription?: true
    heroBadge1?: true
    heroBadge2?: true
    heroBadge3?: true
    prideBadge?: true
    prideTitle?: true
    prideDescription?: true
    prideButtonText?: true
    prideSubtext?: true
    prideRibbonHeading?: true
    barfiHeroBadge?: true
    barfiHeroTitle?: true
    barfiHeroSubtitle?: true
    barfiHeroDescription?: true
    barfiHeroImage?: true
    barfiHeroBgImage?: true
    barfiSecretBadge?: true
    barfiSecretTitle?: true
    sweetsHeroBadge?: true
    sweetsHeroTitle?: true
    sweetsHeroSubtitle?: true
    sweetsHeroBgImage?: true
    bakeryHeroBadge?: true
    bakeryHeroTitle?: true
    bakeryHeroSubtitle?: true
    bakeryHeroDescription?: true
    bakeryHeroBgImage?: true
    cakesHeroBadge?: true
    cakesHeroTitle?: true
    cakesHeroSubtitle?: true
    cakesHeroBgImage?: true
    fastfoodHeroBgImage?: true
    contactHeroBadge?: true
    contactHeroTitle?: true
    contactHeroSubtitle?: true
    footerDescription?: true
    footerNavTitle?: true
    footerDelicaciesTitle?: true
    footerStoreTitle?: true
    mixMithaiPrice?: true
    updatedAt?: true
  }

  export type StoreSettingsCountAggregateInputType = {
    id?: true
    storeName?: true
    phone?: true
    secondaryPhone?: true
    whatsappNumber?: true
    email?: true
    address?: true
    openingHours?: true
    facebookUrl?: true
    instagramUrl?: true
    tiktokUrl?: true
    deliveryFee?: true
    announcement?: true
    heroBadge?: true
    heroTitle?: true
    heroSubtitle?: true
    heroProductId?: true
    specialties?: true
    logoUrl?: true
    faviconUrl?: true
    adminPassword?: true
    fastfoodConfig?: true
    prideBgImage?: true
    heroDescription?: true
    heroBadge1?: true
    heroBadge2?: true
    heroBadge3?: true
    prideBadge?: true
    prideTitle?: true
    prideDescription?: true
    prideButtonText?: true
    prideSubtext?: true
    prideRibbonHeading?: true
    trustStats?: true
    barfiHeroBadge?: true
    barfiHeroTitle?: true
    barfiHeroSubtitle?: true
    barfiHeroDescription?: true
    barfiHeroImage?: true
    barfiHeroBgImage?: true
    barfiSecretBadge?: true
    barfiSecretTitle?: true
    sweetsHeroBadge?: true
    sweetsHeroTitle?: true
    sweetsHeroSubtitle?: true
    sweetsHeroBgImage?: true
    bakeryHeroBadge?: true
    bakeryHeroTitle?: true
    bakeryHeroSubtitle?: true
    bakeryHeroDescription?: true
    bakeryHeroBgImage?: true
    cakesHeroBadge?: true
    cakesHeroTitle?: true
    cakesHeroSubtitle?: true
    cakesHeroBgImage?: true
    fastfoodHeroBgImage?: true
    contactHeroBadge?: true
    contactHeroTitle?: true
    contactHeroSubtitle?: true
    footerDescription?: true
    footerNavTitle?: true
    footerDelicaciesTitle?: true
    footerDelicacies?: true
    footerStoreTitle?: true
    categoryOrderMap?: true
    mixMithaiPrice?: true
    updatedAt?: true
    _all?: true
  }

  export type StoreSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StoreSettings to aggregate.
     */
    where?: StoreSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StoreSettings to fetch.
     */
    orderBy?: StoreSettingsOrderByWithRelationInput | StoreSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StoreSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StoreSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StoreSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StoreSettings
    **/
    _count?: true | StoreSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StoreSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StoreSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StoreSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StoreSettingsMaxAggregateInputType
  }

  export type GetStoreSettingsAggregateType<T extends StoreSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateStoreSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStoreSettings[P]>
      : GetScalarType<T[P], AggregateStoreSettings[P]>
  }




  export type StoreSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StoreSettingsWhereInput
    orderBy?: StoreSettingsOrderByWithAggregationInput | StoreSettingsOrderByWithAggregationInput[]
    by: StoreSettingsScalarFieldEnum[] | StoreSettingsScalarFieldEnum
    having?: StoreSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StoreSettingsCountAggregateInputType | true
    _avg?: StoreSettingsAvgAggregateInputType
    _sum?: StoreSettingsSumAggregateInputType
    _min?: StoreSettingsMinAggregateInputType
    _max?: StoreSettingsMaxAggregateInputType
  }

  export type StoreSettingsGroupByOutputType = {
    id: number
    storeName: string
    phone: string
    secondaryPhone: string
    whatsappNumber: string
    email: string
    address: string
    openingHours: string
    facebookUrl: string
    instagramUrl: string
    tiktokUrl: string
    deliveryFee: number
    announcement: string | null
    heroBadge: string | null
    heroTitle: string | null
    heroSubtitle: string | null
    heroProductId: number | null
    specialties: JsonValue | null
    logoUrl: string | null
    faviconUrl: string | null
    adminPassword: string | null
    fastfoodConfig: JsonValue | null
    prideBgImage: string | null
    heroDescription: string | null
    heroBadge1: string | null
    heroBadge2: string | null
    heroBadge3: string | null
    prideBadge: string | null
    prideTitle: string | null
    prideDescription: string | null
    prideButtonText: string | null
    prideSubtext: string | null
    prideRibbonHeading: string | null
    trustStats: JsonValue | null
    barfiHeroBadge: string | null
    barfiHeroTitle: string | null
    barfiHeroSubtitle: string | null
    barfiHeroDescription: string | null
    barfiHeroImage: string | null
    barfiHeroBgImage: string | null
    barfiSecretBadge: string | null
    barfiSecretTitle: string | null
    sweetsHeroBadge: string | null
    sweetsHeroTitle: string | null
    sweetsHeroSubtitle: string | null
    sweetsHeroBgImage: string | null
    bakeryHeroBadge: string | null
    bakeryHeroTitle: string | null
    bakeryHeroSubtitle: string | null
    bakeryHeroDescription: string | null
    bakeryHeroBgImage: string | null
    cakesHeroBadge: string | null
    cakesHeroTitle: string | null
    cakesHeroSubtitle: string | null
    cakesHeroBgImage: string | null
    fastfoodHeroBgImage: string | null
    contactHeroBadge: string | null
    contactHeroTitle: string | null
    contactHeroSubtitle: string | null
    footerDescription: string | null
    footerNavTitle: string | null
    footerDelicaciesTitle: string | null
    footerDelicacies: JsonValue | null
    footerStoreTitle: string | null
    categoryOrderMap: JsonValue | null
    mixMithaiPrice: number | null
    updatedAt: Date
    _count: StoreSettingsCountAggregateOutputType | null
    _avg: StoreSettingsAvgAggregateOutputType | null
    _sum: StoreSettingsSumAggregateOutputType | null
    _min: StoreSettingsMinAggregateOutputType | null
    _max: StoreSettingsMaxAggregateOutputType | null
  }

  type GetStoreSettingsGroupByPayload<T extends StoreSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StoreSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StoreSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StoreSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], StoreSettingsGroupByOutputType[P]>
        }
      >
    >


  export type StoreSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    storeName?: boolean
    phone?: boolean
    secondaryPhone?: boolean
    whatsappNumber?: boolean
    email?: boolean
    address?: boolean
    openingHours?: boolean
    facebookUrl?: boolean
    instagramUrl?: boolean
    tiktokUrl?: boolean
    deliveryFee?: boolean
    announcement?: boolean
    heroBadge?: boolean
    heroTitle?: boolean
    heroSubtitle?: boolean
    heroProductId?: boolean
    specialties?: boolean
    logoUrl?: boolean
    faviconUrl?: boolean
    adminPassword?: boolean
    fastfoodConfig?: boolean
    prideBgImage?: boolean
    heroDescription?: boolean
    heroBadge1?: boolean
    heroBadge2?: boolean
    heroBadge3?: boolean
    prideBadge?: boolean
    prideTitle?: boolean
    prideDescription?: boolean
    prideButtonText?: boolean
    prideSubtext?: boolean
    prideRibbonHeading?: boolean
    trustStats?: boolean
    barfiHeroBadge?: boolean
    barfiHeroTitle?: boolean
    barfiHeroSubtitle?: boolean
    barfiHeroDescription?: boolean
    barfiHeroImage?: boolean
    barfiHeroBgImage?: boolean
    barfiSecretBadge?: boolean
    barfiSecretTitle?: boolean
    sweetsHeroBadge?: boolean
    sweetsHeroTitle?: boolean
    sweetsHeroSubtitle?: boolean
    sweetsHeroBgImage?: boolean
    bakeryHeroBadge?: boolean
    bakeryHeroTitle?: boolean
    bakeryHeroSubtitle?: boolean
    bakeryHeroDescription?: boolean
    bakeryHeroBgImage?: boolean
    cakesHeroBadge?: boolean
    cakesHeroTitle?: boolean
    cakesHeroSubtitle?: boolean
    cakesHeroBgImage?: boolean
    fastfoodHeroBgImage?: boolean
    contactHeroBadge?: boolean
    contactHeroTitle?: boolean
    contactHeroSubtitle?: boolean
    footerDescription?: boolean
    footerNavTitle?: boolean
    footerDelicaciesTitle?: boolean
    footerDelicacies?: boolean
    footerStoreTitle?: boolean
    categoryOrderMap?: boolean
    mixMithaiPrice?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["storeSettings"]>


  export type StoreSettingsSelectScalar = {
    id?: boolean
    storeName?: boolean
    phone?: boolean
    secondaryPhone?: boolean
    whatsappNumber?: boolean
    email?: boolean
    address?: boolean
    openingHours?: boolean
    facebookUrl?: boolean
    instagramUrl?: boolean
    tiktokUrl?: boolean
    deliveryFee?: boolean
    announcement?: boolean
    heroBadge?: boolean
    heroTitle?: boolean
    heroSubtitle?: boolean
    heroProductId?: boolean
    specialties?: boolean
    logoUrl?: boolean
    faviconUrl?: boolean
    adminPassword?: boolean
    fastfoodConfig?: boolean
    prideBgImage?: boolean
    heroDescription?: boolean
    heroBadge1?: boolean
    heroBadge2?: boolean
    heroBadge3?: boolean
    prideBadge?: boolean
    prideTitle?: boolean
    prideDescription?: boolean
    prideButtonText?: boolean
    prideSubtext?: boolean
    prideRibbonHeading?: boolean
    trustStats?: boolean
    barfiHeroBadge?: boolean
    barfiHeroTitle?: boolean
    barfiHeroSubtitle?: boolean
    barfiHeroDescription?: boolean
    barfiHeroImage?: boolean
    barfiHeroBgImage?: boolean
    barfiSecretBadge?: boolean
    barfiSecretTitle?: boolean
    sweetsHeroBadge?: boolean
    sweetsHeroTitle?: boolean
    sweetsHeroSubtitle?: boolean
    sweetsHeroBgImage?: boolean
    bakeryHeroBadge?: boolean
    bakeryHeroTitle?: boolean
    bakeryHeroSubtitle?: boolean
    bakeryHeroDescription?: boolean
    bakeryHeroBgImage?: boolean
    cakesHeroBadge?: boolean
    cakesHeroTitle?: boolean
    cakesHeroSubtitle?: boolean
    cakesHeroBgImage?: boolean
    fastfoodHeroBgImage?: boolean
    contactHeroBadge?: boolean
    contactHeroTitle?: boolean
    contactHeroSubtitle?: boolean
    footerDescription?: boolean
    footerNavTitle?: boolean
    footerDelicaciesTitle?: boolean
    footerDelicacies?: boolean
    footerStoreTitle?: boolean
    categoryOrderMap?: boolean
    mixMithaiPrice?: boolean
    updatedAt?: boolean
  }


  export type $StoreSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StoreSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      storeName: string
      phone: string
      secondaryPhone: string
      whatsappNumber: string
      email: string
      address: string
      openingHours: string
      facebookUrl: string
      instagramUrl: string
      tiktokUrl: string
      deliveryFee: number
      announcement: string | null
      heroBadge: string | null
      heroTitle: string | null
      heroSubtitle: string | null
      heroProductId: number | null
      specialties: Prisma.JsonValue | null
      logoUrl: string | null
      faviconUrl: string | null
      adminPassword: string | null
      fastfoodConfig: Prisma.JsonValue | null
      prideBgImage: string | null
      heroDescription: string | null
      heroBadge1: string | null
      heroBadge2: string | null
      heroBadge3: string | null
      prideBadge: string | null
      prideTitle: string | null
      prideDescription: string | null
      prideButtonText: string | null
      prideSubtext: string | null
      prideRibbonHeading: string | null
      trustStats: Prisma.JsonValue | null
      barfiHeroBadge: string | null
      barfiHeroTitle: string | null
      barfiHeroSubtitle: string | null
      barfiHeroDescription: string | null
      barfiHeroImage: string | null
      barfiHeroBgImage: string | null
      barfiSecretBadge: string | null
      barfiSecretTitle: string | null
      sweetsHeroBadge: string | null
      sweetsHeroTitle: string | null
      sweetsHeroSubtitle: string | null
      sweetsHeroBgImage: string | null
      bakeryHeroBadge: string | null
      bakeryHeroTitle: string | null
      bakeryHeroSubtitle: string | null
      bakeryHeroDescription: string | null
      bakeryHeroBgImage: string | null
      cakesHeroBadge: string | null
      cakesHeroTitle: string | null
      cakesHeroSubtitle: string | null
      cakesHeroBgImage: string | null
      fastfoodHeroBgImage: string | null
      contactHeroBadge: string | null
      contactHeroTitle: string | null
      contactHeroSubtitle: string | null
      footerDescription: string | null
      footerNavTitle: string | null
      footerDelicaciesTitle: string | null
      footerDelicacies: Prisma.JsonValue | null
      footerStoreTitle: string | null
      categoryOrderMap: Prisma.JsonValue | null
      mixMithaiPrice: number | null
      updatedAt: Date
    }, ExtArgs["result"]["storeSettings"]>
    composites: {}
  }

  type StoreSettingsGetPayload<S extends boolean | null | undefined | StoreSettingsDefaultArgs> = $Result.GetResult<Prisma.$StoreSettingsPayload, S>

  type StoreSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<StoreSettingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: StoreSettingsCountAggregateInputType | true
    }

  export interface StoreSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StoreSettings'], meta: { name: 'StoreSettings' } }
    /**
     * Find zero or one StoreSettings that matches the filter.
     * @param {StoreSettingsFindUniqueArgs} args - Arguments to find a StoreSettings
     * @example
     * // Get one StoreSettings
     * const storeSettings = await prisma.storeSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StoreSettingsFindUniqueArgs>(args: SelectSubset<T, StoreSettingsFindUniqueArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one StoreSettings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {StoreSettingsFindUniqueOrThrowArgs} args - Arguments to find a StoreSettings
     * @example
     * // Get one StoreSettings
     * const storeSettings = await prisma.storeSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StoreSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, StoreSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first StoreSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsFindFirstArgs} args - Arguments to find a StoreSettings
     * @example
     * // Get one StoreSettings
     * const storeSettings = await prisma.storeSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StoreSettingsFindFirstArgs>(args?: SelectSubset<T, StoreSettingsFindFirstArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first StoreSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsFindFirstOrThrowArgs} args - Arguments to find a StoreSettings
     * @example
     * // Get one StoreSettings
     * const storeSettings = await prisma.storeSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StoreSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, StoreSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more StoreSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StoreSettings
     * const storeSettings = await prisma.storeSettings.findMany()
     * 
     * // Get first 10 StoreSettings
     * const storeSettings = await prisma.storeSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const storeSettingsWithIdOnly = await prisma.storeSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StoreSettingsFindManyArgs>(args?: SelectSubset<T, StoreSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a StoreSettings.
     * @param {StoreSettingsCreateArgs} args - Arguments to create a StoreSettings.
     * @example
     * // Create one StoreSettings
     * const StoreSettings = await prisma.storeSettings.create({
     *   data: {
     *     // ... data to create a StoreSettings
     *   }
     * })
     * 
     */
    create<T extends StoreSettingsCreateArgs>(args: SelectSubset<T, StoreSettingsCreateArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many StoreSettings.
     * @param {StoreSettingsCreateManyArgs} args - Arguments to create many StoreSettings.
     * @example
     * // Create many StoreSettings
     * const storeSettings = await prisma.storeSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StoreSettingsCreateManyArgs>(args?: SelectSubset<T, StoreSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a StoreSettings.
     * @param {StoreSettingsDeleteArgs} args - Arguments to delete one StoreSettings.
     * @example
     * // Delete one StoreSettings
     * const StoreSettings = await prisma.storeSettings.delete({
     *   where: {
     *     // ... filter to delete one StoreSettings
     *   }
     * })
     * 
     */
    delete<T extends StoreSettingsDeleteArgs>(args: SelectSubset<T, StoreSettingsDeleteArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one StoreSettings.
     * @param {StoreSettingsUpdateArgs} args - Arguments to update one StoreSettings.
     * @example
     * // Update one StoreSettings
     * const storeSettings = await prisma.storeSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StoreSettingsUpdateArgs>(args: SelectSubset<T, StoreSettingsUpdateArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more StoreSettings.
     * @param {StoreSettingsDeleteManyArgs} args - Arguments to filter StoreSettings to delete.
     * @example
     * // Delete a few StoreSettings
     * const { count } = await prisma.storeSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StoreSettingsDeleteManyArgs>(args?: SelectSubset<T, StoreSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StoreSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StoreSettings
     * const storeSettings = await prisma.storeSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StoreSettingsUpdateManyArgs>(args: SelectSubset<T, StoreSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one StoreSettings.
     * @param {StoreSettingsUpsertArgs} args - Arguments to update or create a StoreSettings.
     * @example
     * // Update or create a StoreSettings
     * const storeSettings = await prisma.storeSettings.upsert({
     *   create: {
     *     // ... data to create a StoreSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StoreSettings we want to update
     *   }
     * })
     */
    upsert<T extends StoreSettingsUpsertArgs>(args: SelectSubset<T, StoreSettingsUpsertArgs<ExtArgs>>): Prisma__StoreSettingsClient<$Result.GetResult<Prisma.$StoreSettingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of StoreSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsCountArgs} args - Arguments to filter StoreSettings to count.
     * @example
     * // Count the number of StoreSettings
     * const count = await prisma.storeSettings.count({
     *   where: {
     *     // ... the filter for the StoreSettings we want to count
     *   }
     * })
    **/
    count<T extends StoreSettingsCountArgs>(
      args?: Subset<T, StoreSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StoreSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StoreSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StoreSettingsAggregateArgs>(args: Subset<T, StoreSettingsAggregateArgs>): Prisma.PrismaPromise<GetStoreSettingsAggregateType<T>>

    /**
     * Group by StoreSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoreSettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StoreSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StoreSettingsGroupByArgs['orderBy'] }
        : { orderBy?: StoreSettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StoreSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStoreSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StoreSettings model
   */
  readonly fields: StoreSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StoreSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StoreSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StoreSettings model
   */ 
  interface StoreSettingsFieldRefs {
    readonly id: FieldRef<"StoreSettings", 'Int'>
    readonly storeName: FieldRef<"StoreSettings", 'String'>
    readonly phone: FieldRef<"StoreSettings", 'String'>
    readonly secondaryPhone: FieldRef<"StoreSettings", 'String'>
    readonly whatsappNumber: FieldRef<"StoreSettings", 'String'>
    readonly email: FieldRef<"StoreSettings", 'String'>
    readonly address: FieldRef<"StoreSettings", 'String'>
    readonly openingHours: FieldRef<"StoreSettings", 'String'>
    readonly facebookUrl: FieldRef<"StoreSettings", 'String'>
    readonly instagramUrl: FieldRef<"StoreSettings", 'String'>
    readonly tiktokUrl: FieldRef<"StoreSettings", 'String'>
    readonly deliveryFee: FieldRef<"StoreSettings", 'Float'>
    readonly announcement: FieldRef<"StoreSettings", 'String'>
    readonly heroBadge: FieldRef<"StoreSettings", 'String'>
    readonly heroTitle: FieldRef<"StoreSettings", 'String'>
    readonly heroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly heroProductId: FieldRef<"StoreSettings", 'Int'>
    readonly specialties: FieldRef<"StoreSettings", 'Json'>
    readonly logoUrl: FieldRef<"StoreSettings", 'String'>
    readonly faviconUrl: FieldRef<"StoreSettings", 'String'>
    readonly adminPassword: FieldRef<"StoreSettings", 'String'>
    readonly fastfoodConfig: FieldRef<"StoreSettings", 'Json'>
    readonly prideBgImage: FieldRef<"StoreSettings", 'String'>
    readonly heroDescription: FieldRef<"StoreSettings", 'String'>
    readonly heroBadge1: FieldRef<"StoreSettings", 'String'>
    readonly heroBadge2: FieldRef<"StoreSettings", 'String'>
    readonly heroBadge3: FieldRef<"StoreSettings", 'String'>
    readonly prideBadge: FieldRef<"StoreSettings", 'String'>
    readonly prideTitle: FieldRef<"StoreSettings", 'String'>
    readonly prideDescription: FieldRef<"StoreSettings", 'String'>
    readonly prideButtonText: FieldRef<"StoreSettings", 'String'>
    readonly prideSubtext: FieldRef<"StoreSettings", 'String'>
    readonly prideRibbonHeading: FieldRef<"StoreSettings", 'String'>
    readonly trustStats: FieldRef<"StoreSettings", 'Json'>
    readonly barfiHeroBadge: FieldRef<"StoreSettings", 'String'>
    readonly barfiHeroTitle: FieldRef<"StoreSettings", 'String'>
    readonly barfiHeroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly barfiHeroDescription: FieldRef<"StoreSettings", 'String'>
    readonly barfiHeroImage: FieldRef<"StoreSettings", 'String'>
    readonly barfiHeroBgImage: FieldRef<"StoreSettings", 'String'>
    readonly barfiSecretBadge: FieldRef<"StoreSettings", 'String'>
    readonly barfiSecretTitle: FieldRef<"StoreSettings", 'String'>
    readonly sweetsHeroBadge: FieldRef<"StoreSettings", 'String'>
    readonly sweetsHeroTitle: FieldRef<"StoreSettings", 'String'>
    readonly sweetsHeroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly sweetsHeroBgImage: FieldRef<"StoreSettings", 'String'>
    readonly bakeryHeroBadge: FieldRef<"StoreSettings", 'String'>
    readonly bakeryHeroTitle: FieldRef<"StoreSettings", 'String'>
    readonly bakeryHeroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly bakeryHeroDescription: FieldRef<"StoreSettings", 'String'>
    readonly bakeryHeroBgImage: FieldRef<"StoreSettings", 'String'>
    readonly cakesHeroBadge: FieldRef<"StoreSettings", 'String'>
    readonly cakesHeroTitle: FieldRef<"StoreSettings", 'String'>
    readonly cakesHeroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly cakesHeroBgImage: FieldRef<"StoreSettings", 'String'>
    readonly fastfoodHeroBgImage: FieldRef<"StoreSettings", 'String'>
    readonly contactHeroBadge: FieldRef<"StoreSettings", 'String'>
    readonly contactHeroTitle: FieldRef<"StoreSettings", 'String'>
    readonly contactHeroSubtitle: FieldRef<"StoreSettings", 'String'>
    readonly footerDescription: FieldRef<"StoreSettings", 'String'>
    readonly footerNavTitle: FieldRef<"StoreSettings", 'String'>
    readonly footerDelicaciesTitle: FieldRef<"StoreSettings", 'String'>
    readonly footerDelicacies: FieldRef<"StoreSettings", 'Json'>
    readonly footerStoreTitle: FieldRef<"StoreSettings", 'String'>
    readonly categoryOrderMap: FieldRef<"StoreSettings", 'Json'>
    readonly mixMithaiPrice: FieldRef<"StoreSettings", 'Float'>
    readonly updatedAt: FieldRef<"StoreSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StoreSettings findUnique
   */
  export type StoreSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter, which StoreSettings to fetch.
     */
    where: StoreSettingsWhereUniqueInput
  }

  /**
   * StoreSettings findUniqueOrThrow
   */
  export type StoreSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter, which StoreSettings to fetch.
     */
    where: StoreSettingsWhereUniqueInput
  }

  /**
   * StoreSettings findFirst
   */
  export type StoreSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter, which StoreSettings to fetch.
     */
    where?: StoreSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StoreSettings to fetch.
     */
    orderBy?: StoreSettingsOrderByWithRelationInput | StoreSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StoreSettings.
     */
    cursor?: StoreSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StoreSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StoreSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StoreSettings.
     */
    distinct?: StoreSettingsScalarFieldEnum | StoreSettingsScalarFieldEnum[]
  }

  /**
   * StoreSettings findFirstOrThrow
   */
  export type StoreSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter, which StoreSettings to fetch.
     */
    where?: StoreSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StoreSettings to fetch.
     */
    orderBy?: StoreSettingsOrderByWithRelationInput | StoreSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StoreSettings.
     */
    cursor?: StoreSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StoreSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StoreSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StoreSettings.
     */
    distinct?: StoreSettingsScalarFieldEnum | StoreSettingsScalarFieldEnum[]
  }

  /**
   * StoreSettings findMany
   */
  export type StoreSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter, which StoreSettings to fetch.
     */
    where?: StoreSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StoreSettings to fetch.
     */
    orderBy?: StoreSettingsOrderByWithRelationInput | StoreSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StoreSettings.
     */
    cursor?: StoreSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StoreSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StoreSettings.
     */
    skip?: number
    distinct?: StoreSettingsScalarFieldEnum | StoreSettingsScalarFieldEnum[]
  }

  /**
   * StoreSettings create
   */
  export type StoreSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * The data needed to create a StoreSettings.
     */
    data: XOR<StoreSettingsCreateInput, StoreSettingsUncheckedCreateInput>
  }

  /**
   * StoreSettings createMany
   */
  export type StoreSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StoreSettings.
     */
    data: StoreSettingsCreateManyInput | StoreSettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StoreSettings update
   */
  export type StoreSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * The data needed to update a StoreSettings.
     */
    data: XOR<StoreSettingsUpdateInput, StoreSettingsUncheckedUpdateInput>
    /**
     * Choose, which StoreSettings to update.
     */
    where: StoreSettingsWhereUniqueInput
  }

  /**
   * StoreSettings updateMany
   */
  export type StoreSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StoreSettings.
     */
    data: XOR<StoreSettingsUpdateManyMutationInput, StoreSettingsUncheckedUpdateManyInput>
    /**
     * Filter which StoreSettings to update
     */
    where?: StoreSettingsWhereInput
  }

  /**
   * StoreSettings upsert
   */
  export type StoreSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * The filter to search for the StoreSettings to update in case it exists.
     */
    where: StoreSettingsWhereUniqueInput
    /**
     * In case the StoreSettings found by the `where` argument doesn't exist, create a new StoreSettings with this data.
     */
    create: XOR<StoreSettingsCreateInput, StoreSettingsUncheckedCreateInput>
    /**
     * In case the StoreSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StoreSettingsUpdateInput, StoreSettingsUncheckedUpdateInput>
  }

  /**
   * StoreSettings delete
   */
  export type StoreSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
    /**
     * Filter which StoreSettings to delete.
     */
    where: StoreSettingsWhereUniqueInput
  }

  /**
   * StoreSettings deleteMany
   */
  export type StoreSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StoreSettings to delete
     */
    where?: StoreSettingsWhereInput
  }

  /**
   * StoreSettings without action
   */
  export type StoreSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoreSettings
     */
    select?: StoreSettingsSelect<ExtArgs> | null
  }


  /**
   * Model PushSubscriber
   */

  export type AggregatePushSubscriber = {
    _count: PushSubscriberCountAggregateOutputType | null
    _min: PushSubscriberMinAggregateOutputType | null
    _max: PushSubscriberMaxAggregateOutputType | null
  }

  export type PushSubscriberMinAggregateOutputType = {
    id: string | null
    endpoint: string | null
    zone: string | null
    city: string | null
    userAgent: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PushSubscriberMaxAggregateOutputType = {
    id: string | null
    endpoint: string | null
    zone: string | null
    city: string | null
    userAgent: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PushSubscriberCountAggregateOutputType = {
    id: number
    endpoint: number
    subscription: number
    zone: number
    city: number
    userAgent: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PushSubscriberMinAggregateInputType = {
    id?: true
    endpoint?: true
    zone?: true
    city?: true
    userAgent?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PushSubscriberMaxAggregateInputType = {
    id?: true
    endpoint?: true
    zone?: true
    city?: true
    userAgent?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PushSubscriberCountAggregateInputType = {
    id?: true
    endpoint?: true
    subscription?: true
    zone?: true
    city?: true
    userAgent?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PushSubscriberAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PushSubscriber to aggregate.
     */
    where?: PushSubscriberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushSubscribers to fetch.
     */
    orderBy?: PushSubscriberOrderByWithRelationInput | PushSubscriberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PushSubscriberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushSubscribers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushSubscribers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PushSubscribers
    **/
    _count?: true | PushSubscriberCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PushSubscriberMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PushSubscriberMaxAggregateInputType
  }

  export type GetPushSubscriberAggregateType<T extends PushSubscriberAggregateArgs> = {
        [P in keyof T & keyof AggregatePushSubscriber]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePushSubscriber[P]>
      : GetScalarType<T[P], AggregatePushSubscriber[P]>
  }




  export type PushSubscriberGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PushSubscriberWhereInput
    orderBy?: PushSubscriberOrderByWithAggregationInput | PushSubscriberOrderByWithAggregationInput[]
    by: PushSubscriberScalarFieldEnum[] | PushSubscriberScalarFieldEnum
    having?: PushSubscriberScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PushSubscriberCountAggregateInputType | true
    _min?: PushSubscriberMinAggregateInputType
    _max?: PushSubscriberMaxAggregateInputType
  }

  export type PushSubscriberGroupByOutputType = {
    id: string
    endpoint: string
    subscription: JsonValue
    zone: string
    city: string | null
    userAgent: string | null
    createdAt: Date
    updatedAt: Date
    _count: PushSubscriberCountAggregateOutputType | null
    _min: PushSubscriberMinAggregateOutputType | null
    _max: PushSubscriberMaxAggregateOutputType | null
  }

  type GetPushSubscriberGroupByPayload<T extends PushSubscriberGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PushSubscriberGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PushSubscriberGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PushSubscriberGroupByOutputType[P]>
            : GetScalarType<T[P], PushSubscriberGroupByOutputType[P]>
        }
      >
    >


  export type PushSubscriberSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    endpoint?: boolean
    subscription?: boolean
    zone?: boolean
    city?: boolean
    userAgent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pushSubscriber"]>


  export type PushSubscriberSelectScalar = {
    id?: boolean
    endpoint?: boolean
    subscription?: boolean
    zone?: boolean
    city?: boolean
    userAgent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $PushSubscriberPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PushSubscriber"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      endpoint: string
      subscription: Prisma.JsonValue
      zone: string
      city: string | null
      userAgent: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["pushSubscriber"]>
    composites: {}
  }

  type PushSubscriberGetPayload<S extends boolean | null | undefined | PushSubscriberDefaultArgs> = $Result.GetResult<Prisma.$PushSubscriberPayload, S>

  type PushSubscriberCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PushSubscriberFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PushSubscriberCountAggregateInputType | true
    }

  export interface PushSubscriberDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PushSubscriber'], meta: { name: 'PushSubscriber' } }
    /**
     * Find zero or one PushSubscriber that matches the filter.
     * @param {PushSubscriberFindUniqueArgs} args - Arguments to find a PushSubscriber
     * @example
     * // Get one PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PushSubscriberFindUniqueArgs>(args: SelectSubset<T, PushSubscriberFindUniqueArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PushSubscriber that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PushSubscriberFindUniqueOrThrowArgs} args - Arguments to find a PushSubscriber
     * @example
     * // Get one PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PushSubscriberFindUniqueOrThrowArgs>(args: SelectSubset<T, PushSubscriberFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PushSubscriber that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberFindFirstArgs} args - Arguments to find a PushSubscriber
     * @example
     * // Get one PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PushSubscriberFindFirstArgs>(args?: SelectSubset<T, PushSubscriberFindFirstArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PushSubscriber that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberFindFirstOrThrowArgs} args - Arguments to find a PushSubscriber
     * @example
     * // Get one PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PushSubscriberFindFirstOrThrowArgs>(args?: SelectSubset<T, PushSubscriberFindFirstOrThrowArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PushSubscribers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PushSubscribers
     * const pushSubscribers = await prisma.pushSubscriber.findMany()
     * 
     * // Get first 10 PushSubscribers
     * const pushSubscribers = await prisma.pushSubscriber.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pushSubscriberWithIdOnly = await prisma.pushSubscriber.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PushSubscriberFindManyArgs>(args?: SelectSubset<T, PushSubscriberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PushSubscriber.
     * @param {PushSubscriberCreateArgs} args - Arguments to create a PushSubscriber.
     * @example
     * // Create one PushSubscriber
     * const PushSubscriber = await prisma.pushSubscriber.create({
     *   data: {
     *     // ... data to create a PushSubscriber
     *   }
     * })
     * 
     */
    create<T extends PushSubscriberCreateArgs>(args: SelectSubset<T, PushSubscriberCreateArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PushSubscribers.
     * @param {PushSubscriberCreateManyArgs} args - Arguments to create many PushSubscribers.
     * @example
     * // Create many PushSubscribers
     * const pushSubscriber = await prisma.pushSubscriber.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PushSubscriberCreateManyArgs>(args?: SelectSubset<T, PushSubscriberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PushSubscriber.
     * @param {PushSubscriberDeleteArgs} args - Arguments to delete one PushSubscriber.
     * @example
     * // Delete one PushSubscriber
     * const PushSubscriber = await prisma.pushSubscriber.delete({
     *   where: {
     *     // ... filter to delete one PushSubscriber
     *   }
     * })
     * 
     */
    delete<T extends PushSubscriberDeleteArgs>(args: SelectSubset<T, PushSubscriberDeleteArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PushSubscriber.
     * @param {PushSubscriberUpdateArgs} args - Arguments to update one PushSubscriber.
     * @example
     * // Update one PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PushSubscriberUpdateArgs>(args: SelectSubset<T, PushSubscriberUpdateArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PushSubscribers.
     * @param {PushSubscriberDeleteManyArgs} args - Arguments to filter PushSubscribers to delete.
     * @example
     * // Delete a few PushSubscribers
     * const { count } = await prisma.pushSubscriber.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PushSubscriberDeleteManyArgs>(args?: SelectSubset<T, PushSubscriberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PushSubscribers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PushSubscribers
     * const pushSubscriber = await prisma.pushSubscriber.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PushSubscriberUpdateManyArgs>(args: SelectSubset<T, PushSubscriberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PushSubscriber.
     * @param {PushSubscriberUpsertArgs} args - Arguments to update or create a PushSubscriber.
     * @example
     * // Update or create a PushSubscriber
     * const pushSubscriber = await prisma.pushSubscriber.upsert({
     *   create: {
     *     // ... data to create a PushSubscriber
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PushSubscriber we want to update
     *   }
     * })
     */
    upsert<T extends PushSubscriberUpsertArgs>(args: SelectSubset<T, PushSubscriberUpsertArgs<ExtArgs>>): Prisma__PushSubscriberClient<$Result.GetResult<Prisma.$PushSubscriberPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PushSubscribers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberCountArgs} args - Arguments to filter PushSubscribers to count.
     * @example
     * // Count the number of PushSubscribers
     * const count = await prisma.pushSubscriber.count({
     *   where: {
     *     // ... the filter for the PushSubscribers we want to count
     *   }
     * })
    **/
    count<T extends PushSubscriberCountArgs>(
      args?: Subset<T, PushSubscriberCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PushSubscriberCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PushSubscriber.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PushSubscriberAggregateArgs>(args: Subset<T, PushSubscriberAggregateArgs>): Prisma.PrismaPromise<GetPushSubscriberAggregateType<T>>

    /**
     * Group by PushSubscriber.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushSubscriberGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PushSubscriberGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PushSubscriberGroupByArgs['orderBy'] }
        : { orderBy?: PushSubscriberGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PushSubscriberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPushSubscriberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PushSubscriber model
   */
  readonly fields: PushSubscriberFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PushSubscriber.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PushSubscriberClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PushSubscriber model
   */ 
  interface PushSubscriberFieldRefs {
    readonly id: FieldRef<"PushSubscriber", 'String'>
    readonly endpoint: FieldRef<"PushSubscriber", 'String'>
    readonly subscription: FieldRef<"PushSubscriber", 'Json'>
    readonly zone: FieldRef<"PushSubscriber", 'String'>
    readonly city: FieldRef<"PushSubscriber", 'String'>
    readonly userAgent: FieldRef<"PushSubscriber", 'String'>
    readonly createdAt: FieldRef<"PushSubscriber", 'DateTime'>
    readonly updatedAt: FieldRef<"PushSubscriber", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PushSubscriber findUnique
   */
  export type PushSubscriberFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter, which PushSubscriber to fetch.
     */
    where: PushSubscriberWhereUniqueInput
  }

  /**
   * PushSubscriber findUniqueOrThrow
   */
  export type PushSubscriberFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter, which PushSubscriber to fetch.
     */
    where: PushSubscriberWhereUniqueInput
  }

  /**
   * PushSubscriber findFirst
   */
  export type PushSubscriberFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter, which PushSubscriber to fetch.
     */
    where?: PushSubscriberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushSubscribers to fetch.
     */
    orderBy?: PushSubscriberOrderByWithRelationInput | PushSubscriberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PushSubscribers.
     */
    cursor?: PushSubscriberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushSubscribers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushSubscribers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PushSubscribers.
     */
    distinct?: PushSubscriberScalarFieldEnum | PushSubscriberScalarFieldEnum[]
  }

  /**
   * PushSubscriber findFirstOrThrow
   */
  export type PushSubscriberFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter, which PushSubscriber to fetch.
     */
    where?: PushSubscriberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushSubscribers to fetch.
     */
    orderBy?: PushSubscriberOrderByWithRelationInput | PushSubscriberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PushSubscribers.
     */
    cursor?: PushSubscriberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushSubscribers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushSubscribers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PushSubscribers.
     */
    distinct?: PushSubscriberScalarFieldEnum | PushSubscriberScalarFieldEnum[]
  }

  /**
   * PushSubscriber findMany
   */
  export type PushSubscriberFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter, which PushSubscribers to fetch.
     */
    where?: PushSubscriberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushSubscribers to fetch.
     */
    orderBy?: PushSubscriberOrderByWithRelationInput | PushSubscriberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PushSubscribers.
     */
    cursor?: PushSubscriberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushSubscribers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushSubscribers.
     */
    skip?: number
    distinct?: PushSubscriberScalarFieldEnum | PushSubscriberScalarFieldEnum[]
  }

  /**
   * PushSubscriber create
   */
  export type PushSubscriberCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * The data needed to create a PushSubscriber.
     */
    data: XOR<PushSubscriberCreateInput, PushSubscriberUncheckedCreateInput>
  }

  /**
   * PushSubscriber createMany
   */
  export type PushSubscriberCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PushSubscribers.
     */
    data: PushSubscriberCreateManyInput | PushSubscriberCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PushSubscriber update
   */
  export type PushSubscriberUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * The data needed to update a PushSubscriber.
     */
    data: XOR<PushSubscriberUpdateInput, PushSubscriberUncheckedUpdateInput>
    /**
     * Choose, which PushSubscriber to update.
     */
    where: PushSubscriberWhereUniqueInput
  }

  /**
   * PushSubscriber updateMany
   */
  export type PushSubscriberUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PushSubscribers.
     */
    data: XOR<PushSubscriberUpdateManyMutationInput, PushSubscriberUncheckedUpdateManyInput>
    /**
     * Filter which PushSubscribers to update
     */
    where?: PushSubscriberWhereInput
  }

  /**
   * PushSubscriber upsert
   */
  export type PushSubscriberUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * The filter to search for the PushSubscriber to update in case it exists.
     */
    where: PushSubscriberWhereUniqueInput
    /**
     * In case the PushSubscriber found by the `where` argument doesn't exist, create a new PushSubscriber with this data.
     */
    create: XOR<PushSubscriberCreateInput, PushSubscriberUncheckedCreateInput>
    /**
     * In case the PushSubscriber was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PushSubscriberUpdateInput, PushSubscriberUncheckedUpdateInput>
  }

  /**
   * PushSubscriber delete
   */
  export type PushSubscriberDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
    /**
     * Filter which PushSubscriber to delete.
     */
    where: PushSubscriberWhereUniqueInput
  }

  /**
   * PushSubscriber deleteMany
   */
  export type PushSubscriberDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PushSubscribers to delete
     */
    where?: PushSubscriberWhereInput
  }

  /**
   * PushSubscriber without action
   */
  export type PushSubscriberDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushSubscriber
     */
    select?: PushSubscriberSelect<ExtArgs> | null
  }


  /**
   * Model PushNotification
   */

  export type AggregatePushNotification = {
    _count: PushNotificationCountAggregateOutputType | null
    _avg: PushNotificationAvgAggregateOutputType | null
    _sum: PushNotificationSumAggregateOutputType | null
    _min: PushNotificationMinAggregateOutputType | null
    _max: PushNotificationMaxAggregateOutputType | null
  }

  export type PushNotificationAvgAggregateOutputType = {
    recipientsCount: number | null
    failedCount: number | null
  }

  export type PushNotificationSumAggregateOutputType = {
    recipientsCount: number | null
    failedCount: number | null
  }

  export type PushNotificationMinAggregateOutputType = {
    id: string | null
    title: string | null
    message: string | null
    type: string | null
    imageUrl: string | null
    zone: string | null
    url: string | null
    badgeText: string | null
    recipientsCount: number | null
    failedCount: number | null
    active: boolean | null
    sentAt: Date | null
    createdAt: Date | null
  }

  export type PushNotificationMaxAggregateOutputType = {
    id: string | null
    title: string | null
    message: string | null
    type: string | null
    imageUrl: string | null
    zone: string | null
    url: string | null
    badgeText: string | null
    recipientsCount: number | null
    failedCount: number | null
    active: boolean | null
    sentAt: Date | null
    createdAt: Date | null
  }

  export type PushNotificationCountAggregateOutputType = {
    id: number
    title: number
    message: number
    type: number
    imageUrl: number
    zone: number
    url: number
    badgeText: number
    recipientsCount: number
    failedCount: number
    active: number
    sentAt: number
    createdAt: number
    _all: number
  }


  export type PushNotificationAvgAggregateInputType = {
    recipientsCount?: true
    failedCount?: true
  }

  export type PushNotificationSumAggregateInputType = {
    recipientsCount?: true
    failedCount?: true
  }

  export type PushNotificationMinAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    imageUrl?: true
    zone?: true
    url?: true
    badgeText?: true
    recipientsCount?: true
    failedCount?: true
    active?: true
    sentAt?: true
    createdAt?: true
  }

  export type PushNotificationMaxAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    imageUrl?: true
    zone?: true
    url?: true
    badgeText?: true
    recipientsCount?: true
    failedCount?: true
    active?: true
    sentAt?: true
    createdAt?: true
  }

  export type PushNotificationCountAggregateInputType = {
    id?: true
    title?: true
    message?: true
    type?: true
    imageUrl?: true
    zone?: true
    url?: true
    badgeText?: true
    recipientsCount?: true
    failedCount?: true
    active?: true
    sentAt?: true
    createdAt?: true
    _all?: true
  }

  export type PushNotificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PushNotification to aggregate.
     */
    where?: PushNotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushNotifications to fetch.
     */
    orderBy?: PushNotificationOrderByWithRelationInput | PushNotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PushNotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushNotifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushNotifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PushNotifications
    **/
    _count?: true | PushNotificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PushNotificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PushNotificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PushNotificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PushNotificationMaxAggregateInputType
  }

  export type GetPushNotificationAggregateType<T extends PushNotificationAggregateArgs> = {
        [P in keyof T & keyof AggregatePushNotification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePushNotification[P]>
      : GetScalarType<T[P], AggregatePushNotification[P]>
  }




  export type PushNotificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PushNotificationWhereInput
    orderBy?: PushNotificationOrderByWithAggregationInput | PushNotificationOrderByWithAggregationInput[]
    by: PushNotificationScalarFieldEnum[] | PushNotificationScalarFieldEnum
    having?: PushNotificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PushNotificationCountAggregateInputType | true
    _avg?: PushNotificationAvgAggregateInputType
    _sum?: PushNotificationSumAggregateInputType
    _min?: PushNotificationMinAggregateInputType
    _max?: PushNotificationMaxAggregateInputType
  }

  export type PushNotificationGroupByOutputType = {
    id: string
    title: string
    message: string | null
    type: string
    imageUrl: string | null
    zone: string
    url: string
    badgeText: string | null
    recipientsCount: number
    failedCount: number
    active: boolean
    sentAt: Date
    createdAt: Date
    _count: PushNotificationCountAggregateOutputType | null
    _avg: PushNotificationAvgAggregateOutputType | null
    _sum: PushNotificationSumAggregateOutputType | null
    _min: PushNotificationMinAggregateOutputType | null
    _max: PushNotificationMaxAggregateOutputType | null
  }

  type GetPushNotificationGroupByPayload<T extends PushNotificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PushNotificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PushNotificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PushNotificationGroupByOutputType[P]>
            : GetScalarType<T[P], PushNotificationGroupByOutputType[P]>
        }
      >
    >


  export type PushNotificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    imageUrl?: boolean
    zone?: boolean
    url?: boolean
    badgeText?: boolean
    recipientsCount?: boolean
    failedCount?: boolean
    active?: boolean
    sentAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["pushNotification"]>


  export type PushNotificationSelectScalar = {
    id?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    imageUrl?: boolean
    zone?: boolean
    url?: boolean
    badgeText?: boolean
    recipientsCount?: boolean
    failedCount?: boolean
    active?: boolean
    sentAt?: boolean
    createdAt?: boolean
  }


  export type $PushNotificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PushNotification"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      message: string | null
      type: string
      imageUrl: string | null
      zone: string
      url: string
      badgeText: string | null
      recipientsCount: number
      failedCount: number
      active: boolean
      sentAt: Date
      createdAt: Date
    }, ExtArgs["result"]["pushNotification"]>
    composites: {}
  }

  type PushNotificationGetPayload<S extends boolean | null | undefined | PushNotificationDefaultArgs> = $Result.GetResult<Prisma.$PushNotificationPayload, S>

  type PushNotificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PushNotificationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PushNotificationCountAggregateInputType | true
    }

  export interface PushNotificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PushNotification'], meta: { name: 'PushNotification' } }
    /**
     * Find zero or one PushNotification that matches the filter.
     * @param {PushNotificationFindUniqueArgs} args - Arguments to find a PushNotification
     * @example
     * // Get one PushNotification
     * const pushNotification = await prisma.pushNotification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PushNotificationFindUniqueArgs>(args: SelectSubset<T, PushNotificationFindUniqueArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PushNotification that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PushNotificationFindUniqueOrThrowArgs} args - Arguments to find a PushNotification
     * @example
     * // Get one PushNotification
     * const pushNotification = await prisma.pushNotification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PushNotificationFindUniqueOrThrowArgs>(args: SelectSubset<T, PushNotificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PushNotification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationFindFirstArgs} args - Arguments to find a PushNotification
     * @example
     * // Get one PushNotification
     * const pushNotification = await prisma.pushNotification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PushNotificationFindFirstArgs>(args?: SelectSubset<T, PushNotificationFindFirstArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PushNotification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationFindFirstOrThrowArgs} args - Arguments to find a PushNotification
     * @example
     * // Get one PushNotification
     * const pushNotification = await prisma.pushNotification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PushNotificationFindFirstOrThrowArgs>(args?: SelectSubset<T, PushNotificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PushNotifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PushNotifications
     * const pushNotifications = await prisma.pushNotification.findMany()
     * 
     * // Get first 10 PushNotifications
     * const pushNotifications = await prisma.pushNotification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pushNotificationWithIdOnly = await prisma.pushNotification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PushNotificationFindManyArgs>(args?: SelectSubset<T, PushNotificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PushNotification.
     * @param {PushNotificationCreateArgs} args - Arguments to create a PushNotification.
     * @example
     * // Create one PushNotification
     * const PushNotification = await prisma.pushNotification.create({
     *   data: {
     *     // ... data to create a PushNotification
     *   }
     * })
     * 
     */
    create<T extends PushNotificationCreateArgs>(args: SelectSubset<T, PushNotificationCreateArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PushNotifications.
     * @param {PushNotificationCreateManyArgs} args - Arguments to create many PushNotifications.
     * @example
     * // Create many PushNotifications
     * const pushNotification = await prisma.pushNotification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PushNotificationCreateManyArgs>(args?: SelectSubset<T, PushNotificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PushNotification.
     * @param {PushNotificationDeleteArgs} args - Arguments to delete one PushNotification.
     * @example
     * // Delete one PushNotification
     * const PushNotification = await prisma.pushNotification.delete({
     *   where: {
     *     // ... filter to delete one PushNotification
     *   }
     * })
     * 
     */
    delete<T extends PushNotificationDeleteArgs>(args: SelectSubset<T, PushNotificationDeleteArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PushNotification.
     * @param {PushNotificationUpdateArgs} args - Arguments to update one PushNotification.
     * @example
     * // Update one PushNotification
     * const pushNotification = await prisma.pushNotification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PushNotificationUpdateArgs>(args: SelectSubset<T, PushNotificationUpdateArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PushNotifications.
     * @param {PushNotificationDeleteManyArgs} args - Arguments to filter PushNotifications to delete.
     * @example
     * // Delete a few PushNotifications
     * const { count } = await prisma.pushNotification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PushNotificationDeleteManyArgs>(args?: SelectSubset<T, PushNotificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PushNotifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PushNotifications
     * const pushNotification = await prisma.pushNotification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PushNotificationUpdateManyArgs>(args: SelectSubset<T, PushNotificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PushNotification.
     * @param {PushNotificationUpsertArgs} args - Arguments to update or create a PushNotification.
     * @example
     * // Update or create a PushNotification
     * const pushNotification = await prisma.pushNotification.upsert({
     *   create: {
     *     // ... data to create a PushNotification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PushNotification we want to update
     *   }
     * })
     */
    upsert<T extends PushNotificationUpsertArgs>(args: SelectSubset<T, PushNotificationUpsertArgs<ExtArgs>>): Prisma__PushNotificationClient<$Result.GetResult<Prisma.$PushNotificationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PushNotifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationCountArgs} args - Arguments to filter PushNotifications to count.
     * @example
     * // Count the number of PushNotifications
     * const count = await prisma.pushNotification.count({
     *   where: {
     *     // ... the filter for the PushNotifications we want to count
     *   }
     * })
    **/
    count<T extends PushNotificationCountArgs>(
      args?: Subset<T, PushNotificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PushNotificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PushNotification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PushNotificationAggregateArgs>(args: Subset<T, PushNotificationAggregateArgs>): Prisma.PrismaPromise<GetPushNotificationAggregateType<T>>

    /**
     * Group by PushNotification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PushNotificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PushNotificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PushNotificationGroupByArgs['orderBy'] }
        : { orderBy?: PushNotificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PushNotificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPushNotificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PushNotification model
   */
  readonly fields: PushNotificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PushNotification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PushNotificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PushNotification model
   */ 
  interface PushNotificationFieldRefs {
    readonly id: FieldRef<"PushNotification", 'String'>
    readonly title: FieldRef<"PushNotification", 'String'>
    readonly message: FieldRef<"PushNotification", 'String'>
    readonly type: FieldRef<"PushNotification", 'String'>
    readonly imageUrl: FieldRef<"PushNotification", 'String'>
    readonly zone: FieldRef<"PushNotification", 'String'>
    readonly url: FieldRef<"PushNotification", 'String'>
    readonly badgeText: FieldRef<"PushNotification", 'String'>
    readonly recipientsCount: FieldRef<"PushNotification", 'Int'>
    readonly failedCount: FieldRef<"PushNotification", 'Int'>
    readonly active: FieldRef<"PushNotification", 'Boolean'>
    readonly sentAt: FieldRef<"PushNotification", 'DateTime'>
    readonly createdAt: FieldRef<"PushNotification", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PushNotification findUnique
   */
  export type PushNotificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter, which PushNotification to fetch.
     */
    where: PushNotificationWhereUniqueInput
  }

  /**
   * PushNotification findUniqueOrThrow
   */
  export type PushNotificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter, which PushNotification to fetch.
     */
    where: PushNotificationWhereUniqueInput
  }

  /**
   * PushNotification findFirst
   */
  export type PushNotificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter, which PushNotification to fetch.
     */
    where?: PushNotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushNotifications to fetch.
     */
    orderBy?: PushNotificationOrderByWithRelationInput | PushNotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PushNotifications.
     */
    cursor?: PushNotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushNotifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushNotifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PushNotifications.
     */
    distinct?: PushNotificationScalarFieldEnum | PushNotificationScalarFieldEnum[]
  }

  /**
   * PushNotification findFirstOrThrow
   */
  export type PushNotificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter, which PushNotification to fetch.
     */
    where?: PushNotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushNotifications to fetch.
     */
    orderBy?: PushNotificationOrderByWithRelationInput | PushNotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PushNotifications.
     */
    cursor?: PushNotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushNotifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushNotifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PushNotifications.
     */
    distinct?: PushNotificationScalarFieldEnum | PushNotificationScalarFieldEnum[]
  }

  /**
   * PushNotification findMany
   */
  export type PushNotificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter, which PushNotifications to fetch.
     */
    where?: PushNotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PushNotifications to fetch.
     */
    orderBy?: PushNotificationOrderByWithRelationInput | PushNotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PushNotifications.
     */
    cursor?: PushNotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PushNotifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PushNotifications.
     */
    skip?: number
    distinct?: PushNotificationScalarFieldEnum | PushNotificationScalarFieldEnum[]
  }

  /**
   * PushNotification create
   */
  export type PushNotificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * The data needed to create a PushNotification.
     */
    data: XOR<PushNotificationCreateInput, PushNotificationUncheckedCreateInput>
  }

  /**
   * PushNotification createMany
   */
  export type PushNotificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PushNotifications.
     */
    data: PushNotificationCreateManyInput | PushNotificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PushNotification update
   */
  export type PushNotificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * The data needed to update a PushNotification.
     */
    data: XOR<PushNotificationUpdateInput, PushNotificationUncheckedUpdateInput>
    /**
     * Choose, which PushNotification to update.
     */
    where: PushNotificationWhereUniqueInput
  }

  /**
   * PushNotification updateMany
   */
  export type PushNotificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PushNotifications.
     */
    data: XOR<PushNotificationUpdateManyMutationInput, PushNotificationUncheckedUpdateManyInput>
    /**
     * Filter which PushNotifications to update
     */
    where?: PushNotificationWhereInput
  }

  /**
   * PushNotification upsert
   */
  export type PushNotificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * The filter to search for the PushNotification to update in case it exists.
     */
    where: PushNotificationWhereUniqueInput
    /**
     * In case the PushNotification found by the `where` argument doesn't exist, create a new PushNotification with this data.
     */
    create: XOR<PushNotificationCreateInput, PushNotificationUncheckedCreateInput>
    /**
     * In case the PushNotification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PushNotificationUpdateInput, PushNotificationUncheckedUpdateInput>
  }

  /**
   * PushNotification delete
   */
  export type PushNotificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
    /**
     * Filter which PushNotification to delete.
     */
    where: PushNotificationWhereUniqueInput
  }

  /**
   * PushNotification deleteMany
   */
  export type PushNotificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PushNotifications to delete
     */
    where?: PushNotificationWhereInput
  }

  /**
   * PushNotification without action
   */
  export type PushNotificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PushNotification
     */
    select?: PushNotificationSelect<ExtArgs> | null
  }


  /**
   * Model PromotionalCampaign
   */

  export type AggregatePromotionalCampaign = {
    _count: PromotionalCampaignCountAggregateOutputType | null
    _avg: PromotionalCampaignAvgAggregateOutputType | null
    _sum: PromotionalCampaignSumAggregateOutputType | null
    _min: PromotionalCampaignMinAggregateOutputType | null
    _max: PromotionalCampaignMaxAggregateOutputType | null
  }

  export type PromotionalCampaignAvgAggregateOutputType = {
    id: number | null
    discountValue: number | null
    priority: number | null
    displayDelaySeconds: number | null
    frequencyHours: number | null
  }

  export type PromotionalCampaignSumAggregateOutputType = {
    id: number | null
    discountValue: number | null
    priority: number | null
    displayDelaySeconds: number | null
    frequencyHours: number | null
  }

  export type PromotionalCampaignMinAggregateOutputType = {
    id: number | null
    title: string | null
    subtitle: string | null
    bannerImage: string | null
    template: string | null
    displayLocation: string | null
    discountType: string | null
    discountValue: number | null
    startDate: Date | null
    endDate: Date | null
    timezone: string | null
    ctaText: string | null
    ctaDestination: string | null
    ctaUrl: string | null
    priority: number | null
    displayDelaySeconds: number | null
    frequencyHours: number | null
    badgeText: string | null
    accentColor: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PromotionalCampaignMaxAggregateOutputType = {
    id: number | null
    title: string | null
    subtitle: string | null
    bannerImage: string | null
    template: string | null
    displayLocation: string | null
    discountType: string | null
    discountValue: number | null
    startDate: Date | null
    endDate: Date | null
    timezone: string | null
    ctaText: string | null
    ctaDestination: string | null
    ctaUrl: string | null
    priority: number | null
    displayDelaySeconds: number | null
    frequencyHours: number | null
    badgeText: string | null
    accentColor: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PromotionalCampaignCountAggregateOutputType = {
    id: number
    title: number
    subtitle: number
    bannerImage: number
    template: number
    displayLocation: number
    discountType: number
    discountValue: number
    startDate: number
    endDate: number
    timezone: number
    ctaText: number
    ctaDestination: number
    ctaUrl: number
    targetZones: number
    targetCities: number
    priority: number
    displayDelaySeconds: number
    frequencyHours: number
    badgeText: number
    accentColor: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PromotionalCampaignAvgAggregateInputType = {
    id?: true
    discountValue?: true
    priority?: true
    displayDelaySeconds?: true
    frequencyHours?: true
  }

  export type PromotionalCampaignSumAggregateInputType = {
    id?: true
    discountValue?: true
    priority?: true
    displayDelaySeconds?: true
    frequencyHours?: true
  }

  export type PromotionalCampaignMinAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    bannerImage?: true
    template?: true
    displayLocation?: true
    discountType?: true
    discountValue?: true
    startDate?: true
    endDate?: true
    timezone?: true
    ctaText?: true
    ctaDestination?: true
    ctaUrl?: true
    priority?: true
    displayDelaySeconds?: true
    frequencyHours?: true
    badgeText?: true
    accentColor?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PromotionalCampaignMaxAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    bannerImage?: true
    template?: true
    displayLocation?: true
    discountType?: true
    discountValue?: true
    startDate?: true
    endDate?: true
    timezone?: true
    ctaText?: true
    ctaDestination?: true
    ctaUrl?: true
    priority?: true
    displayDelaySeconds?: true
    frequencyHours?: true
    badgeText?: true
    accentColor?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PromotionalCampaignCountAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    bannerImage?: true
    template?: true
    displayLocation?: true
    discountType?: true
    discountValue?: true
    startDate?: true
    endDate?: true
    timezone?: true
    ctaText?: true
    ctaDestination?: true
    ctaUrl?: true
    targetZones?: true
    targetCities?: true
    priority?: true
    displayDelaySeconds?: true
    frequencyHours?: true
    badgeText?: true
    accentColor?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PromotionalCampaignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromotionalCampaign to aggregate.
     */
    where?: PromotionalCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionalCampaigns to fetch.
     */
    orderBy?: PromotionalCampaignOrderByWithRelationInput | PromotionalCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromotionalCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionalCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionalCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PromotionalCampaigns
    **/
    _count?: true | PromotionalCampaignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromotionalCampaignAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromotionalCampaignSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromotionalCampaignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromotionalCampaignMaxAggregateInputType
  }

  export type GetPromotionalCampaignAggregateType<T extends PromotionalCampaignAggregateArgs> = {
        [P in keyof T & keyof AggregatePromotionalCampaign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromotionalCampaign[P]>
      : GetScalarType<T[P], AggregatePromotionalCampaign[P]>
  }




  export type PromotionalCampaignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromotionalCampaignWhereInput
    orderBy?: PromotionalCampaignOrderByWithAggregationInput | PromotionalCampaignOrderByWithAggregationInput[]
    by: PromotionalCampaignScalarFieldEnum[] | PromotionalCampaignScalarFieldEnum
    having?: PromotionalCampaignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromotionalCampaignCountAggregateInputType | true
    _avg?: PromotionalCampaignAvgAggregateInputType
    _sum?: PromotionalCampaignSumAggregateInputType
    _min?: PromotionalCampaignMinAggregateInputType
    _max?: PromotionalCampaignMaxAggregateInputType
  }

  export type PromotionalCampaignGroupByOutputType = {
    id: number
    title: string
    subtitle: string | null
    bannerImage: string | null
    template: string
    displayLocation: string
    discountType: string
    discountValue: number
    startDate: Date
    endDate: Date
    timezone: string
    ctaText: string
    ctaDestination: string
    ctaUrl: string | null
    targetZones: JsonValue | null
    targetCities: JsonValue | null
    priority: number
    displayDelaySeconds: number
    frequencyHours: number
    badgeText: string | null
    accentColor: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: PromotionalCampaignCountAggregateOutputType | null
    _avg: PromotionalCampaignAvgAggregateOutputType | null
    _sum: PromotionalCampaignSumAggregateOutputType | null
    _min: PromotionalCampaignMinAggregateOutputType | null
    _max: PromotionalCampaignMaxAggregateOutputType | null
  }

  type GetPromotionalCampaignGroupByPayload<T extends PromotionalCampaignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromotionalCampaignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromotionalCampaignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromotionalCampaignGroupByOutputType[P]>
            : GetScalarType<T[P], PromotionalCampaignGroupByOutputType[P]>
        }
      >
    >


  export type PromotionalCampaignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    subtitle?: boolean
    bannerImage?: boolean
    template?: boolean
    displayLocation?: boolean
    discountType?: boolean
    discountValue?: boolean
    startDate?: boolean
    endDate?: boolean
    timezone?: boolean
    ctaText?: boolean
    ctaDestination?: boolean
    ctaUrl?: boolean
    targetZones?: boolean
    targetCities?: boolean
    priority?: boolean
    displayDelaySeconds?: boolean
    frequencyHours?: boolean
    badgeText?: boolean
    accentColor?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    products?: boolean | PromotionalCampaign$productsArgs<ExtArgs>
    analytics?: boolean | PromotionalCampaign$analyticsArgs<ExtArgs>
    _count?: boolean | PromotionalCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promotionalCampaign"]>


  export type PromotionalCampaignSelectScalar = {
    id?: boolean
    title?: boolean
    subtitle?: boolean
    bannerImage?: boolean
    template?: boolean
    displayLocation?: boolean
    discountType?: boolean
    discountValue?: boolean
    startDate?: boolean
    endDate?: boolean
    timezone?: boolean
    ctaText?: boolean
    ctaDestination?: boolean
    ctaUrl?: boolean
    targetZones?: boolean
    targetCities?: boolean
    priority?: boolean
    displayDelaySeconds?: boolean
    frequencyHours?: boolean
    badgeText?: boolean
    accentColor?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PromotionalCampaignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | PromotionalCampaign$productsArgs<ExtArgs>
    analytics?: boolean | PromotionalCampaign$analyticsArgs<ExtArgs>
    _count?: boolean | PromotionalCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $PromotionalCampaignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PromotionalCampaign"
    objects: {
      products: Prisma.$CampaignProductPayload<ExtArgs>[]
      analytics: Prisma.$CampaignAnalyticsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      subtitle: string | null
      bannerImage: string | null
      template: string
      displayLocation: string
      discountType: string
      discountValue: number
      startDate: Date
      endDate: Date
      timezone: string
      ctaText: string
      ctaDestination: string
      ctaUrl: string | null
      targetZones: Prisma.JsonValue | null
      targetCities: Prisma.JsonValue | null
      priority: number
      displayDelaySeconds: number
      frequencyHours: number
      badgeText: string | null
      accentColor: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["promotionalCampaign"]>
    composites: {}
  }

  type PromotionalCampaignGetPayload<S extends boolean | null | undefined | PromotionalCampaignDefaultArgs> = $Result.GetResult<Prisma.$PromotionalCampaignPayload, S>

  type PromotionalCampaignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PromotionalCampaignFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PromotionalCampaignCountAggregateInputType | true
    }

  export interface PromotionalCampaignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PromotionalCampaign'], meta: { name: 'PromotionalCampaign' } }
    /**
     * Find zero or one PromotionalCampaign that matches the filter.
     * @param {PromotionalCampaignFindUniqueArgs} args - Arguments to find a PromotionalCampaign
     * @example
     * // Get one PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromotionalCampaignFindUniqueArgs>(args: SelectSubset<T, PromotionalCampaignFindUniqueArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PromotionalCampaign that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PromotionalCampaignFindUniqueOrThrowArgs} args - Arguments to find a PromotionalCampaign
     * @example
     * // Get one PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromotionalCampaignFindUniqueOrThrowArgs>(args: SelectSubset<T, PromotionalCampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PromotionalCampaign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignFindFirstArgs} args - Arguments to find a PromotionalCampaign
     * @example
     * // Get one PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromotionalCampaignFindFirstArgs>(args?: SelectSubset<T, PromotionalCampaignFindFirstArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PromotionalCampaign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignFindFirstOrThrowArgs} args - Arguments to find a PromotionalCampaign
     * @example
     * // Get one PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromotionalCampaignFindFirstOrThrowArgs>(args?: SelectSubset<T, PromotionalCampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PromotionalCampaigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PromotionalCampaigns
     * const promotionalCampaigns = await prisma.promotionalCampaign.findMany()
     * 
     * // Get first 10 PromotionalCampaigns
     * const promotionalCampaigns = await prisma.promotionalCampaign.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promotionalCampaignWithIdOnly = await prisma.promotionalCampaign.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromotionalCampaignFindManyArgs>(args?: SelectSubset<T, PromotionalCampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PromotionalCampaign.
     * @param {PromotionalCampaignCreateArgs} args - Arguments to create a PromotionalCampaign.
     * @example
     * // Create one PromotionalCampaign
     * const PromotionalCampaign = await prisma.promotionalCampaign.create({
     *   data: {
     *     // ... data to create a PromotionalCampaign
     *   }
     * })
     * 
     */
    create<T extends PromotionalCampaignCreateArgs>(args: SelectSubset<T, PromotionalCampaignCreateArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PromotionalCampaigns.
     * @param {PromotionalCampaignCreateManyArgs} args - Arguments to create many PromotionalCampaigns.
     * @example
     * // Create many PromotionalCampaigns
     * const promotionalCampaign = await prisma.promotionalCampaign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromotionalCampaignCreateManyArgs>(args?: SelectSubset<T, PromotionalCampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PromotionalCampaign.
     * @param {PromotionalCampaignDeleteArgs} args - Arguments to delete one PromotionalCampaign.
     * @example
     * // Delete one PromotionalCampaign
     * const PromotionalCampaign = await prisma.promotionalCampaign.delete({
     *   where: {
     *     // ... filter to delete one PromotionalCampaign
     *   }
     * })
     * 
     */
    delete<T extends PromotionalCampaignDeleteArgs>(args: SelectSubset<T, PromotionalCampaignDeleteArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PromotionalCampaign.
     * @param {PromotionalCampaignUpdateArgs} args - Arguments to update one PromotionalCampaign.
     * @example
     * // Update one PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromotionalCampaignUpdateArgs>(args: SelectSubset<T, PromotionalCampaignUpdateArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PromotionalCampaigns.
     * @param {PromotionalCampaignDeleteManyArgs} args - Arguments to filter PromotionalCampaigns to delete.
     * @example
     * // Delete a few PromotionalCampaigns
     * const { count } = await prisma.promotionalCampaign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromotionalCampaignDeleteManyArgs>(args?: SelectSubset<T, PromotionalCampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromotionalCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PromotionalCampaigns
     * const promotionalCampaign = await prisma.promotionalCampaign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromotionalCampaignUpdateManyArgs>(args: SelectSubset<T, PromotionalCampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PromotionalCampaign.
     * @param {PromotionalCampaignUpsertArgs} args - Arguments to update or create a PromotionalCampaign.
     * @example
     * // Update or create a PromotionalCampaign
     * const promotionalCampaign = await prisma.promotionalCampaign.upsert({
     *   create: {
     *     // ... data to create a PromotionalCampaign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PromotionalCampaign we want to update
     *   }
     * })
     */
    upsert<T extends PromotionalCampaignUpsertArgs>(args: SelectSubset<T, PromotionalCampaignUpsertArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PromotionalCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignCountArgs} args - Arguments to filter PromotionalCampaigns to count.
     * @example
     * // Count the number of PromotionalCampaigns
     * const count = await prisma.promotionalCampaign.count({
     *   where: {
     *     // ... the filter for the PromotionalCampaigns we want to count
     *   }
     * })
    **/
    count<T extends PromotionalCampaignCountArgs>(
      args?: Subset<T, PromotionalCampaignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromotionalCampaignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PromotionalCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PromotionalCampaignAggregateArgs>(args: Subset<T, PromotionalCampaignAggregateArgs>): Prisma.PrismaPromise<GetPromotionalCampaignAggregateType<T>>

    /**
     * Group by PromotionalCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionalCampaignGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PromotionalCampaignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromotionalCampaignGroupByArgs['orderBy'] }
        : { orderBy?: PromotionalCampaignGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PromotionalCampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromotionalCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PromotionalCampaign model
   */
  readonly fields: PromotionalCampaignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PromotionalCampaign.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromotionalCampaignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    products<T extends PromotionalCampaign$productsArgs<ExtArgs> = {}>(args?: Subset<T, PromotionalCampaign$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findMany"> | Null>
    analytics<T extends PromotionalCampaign$analyticsArgs<ExtArgs> = {}>(args?: Subset<T, PromotionalCampaign$analyticsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PromotionalCampaign model
   */ 
  interface PromotionalCampaignFieldRefs {
    readonly id: FieldRef<"PromotionalCampaign", 'Int'>
    readonly title: FieldRef<"PromotionalCampaign", 'String'>
    readonly subtitle: FieldRef<"PromotionalCampaign", 'String'>
    readonly bannerImage: FieldRef<"PromotionalCampaign", 'String'>
    readonly template: FieldRef<"PromotionalCampaign", 'String'>
    readonly displayLocation: FieldRef<"PromotionalCampaign", 'String'>
    readonly discountType: FieldRef<"PromotionalCampaign", 'String'>
    readonly discountValue: FieldRef<"PromotionalCampaign", 'Float'>
    readonly startDate: FieldRef<"PromotionalCampaign", 'DateTime'>
    readonly endDate: FieldRef<"PromotionalCampaign", 'DateTime'>
    readonly timezone: FieldRef<"PromotionalCampaign", 'String'>
    readonly ctaText: FieldRef<"PromotionalCampaign", 'String'>
    readonly ctaDestination: FieldRef<"PromotionalCampaign", 'String'>
    readonly ctaUrl: FieldRef<"PromotionalCampaign", 'String'>
    readonly targetZones: FieldRef<"PromotionalCampaign", 'Json'>
    readonly targetCities: FieldRef<"PromotionalCampaign", 'Json'>
    readonly priority: FieldRef<"PromotionalCampaign", 'Int'>
    readonly displayDelaySeconds: FieldRef<"PromotionalCampaign", 'Int'>
    readonly frequencyHours: FieldRef<"PromotionalCampaign", 'Int'>
    readonly badgeText: FieldRef<"PromotionalCampaign", 'String'>
    readonly accentColor: FieldRef<"PromotionalCampaign", 'String'>
    readonly isActive: FieldRef<"PromotionalCampaign", 'Boolean'>
    readonly createdAt: FieldRef<"PromotionalCampaign", 'DateTime'>
    readonly updatedAt: FieldRef<"PromotionalCampaign", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PromotionalCampaign findUnique
   */
  export type PromotionalCampaignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionalCampaign to fetch.
     */
    where: PromotionalCampaignWhereUniqueInput
  }

  /**
   * PromotionalCampaign findUniqueOrThrow
   */
  export type PromotionalCampaignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionalCampaign to fetch.
     */
    where: PromotionalCampaignWhereUniqueInput
  }

  /**
   * PromotionalCampaign findFirst
   */
  export type PromotionalCampaignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionalCampaign to fetch.
     */
    where?: PromotionalCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionalCampaigns to fetch.
     */
    orderBy?: PromotionalCampaignOrderByWithRelationInput | PromotionalCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromotionalCampaigns.
     */
    cursor?: PromotionalCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionalCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionalCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromotionalCampaigns.
     */
    distinct?: PromotionalCampaignScalarFieldEnum | PromotionalCampaignScalarFieldEnum[]
  }

  /**
   * PromotionalCampaign findFirstOrThrow
   */
  export type PromotionalCampaignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionalCampaign to fetch.
     */
    where?: PromotionalCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionalCampaigns to fetch.
     */
    orderBy?: PromotionalCampaignOrderByWithRelationInput | PromotionalCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromotionalCampaigns.
     */
    cursor?: PromotionalCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionalCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionalCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromotionalCampaigns.
     */
    distinct?: PromotionalCampaignScalarFieldEnum | PromotionalCampaignScalarFieldEnum[]
  }

  /**
   * PromotionalCampaign findMany
   */
  export type PromotionalCampaignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionalCampaigns to fetch.
     */
    where?: PromotionalCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionalCampaigns to fetch.
     */
    orderBy?: PromotionalCampaignOrderByWithRelationInput | PromotionalCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PromotionalCampaigns.
     */
    cursor?: PromotionalCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionalCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionalCampaigns.
     */
    skip?: number
    distinct?: PromotionalCampaignScalarFieldEnum | PromotionalCampaignScalarFieldEnum[]
  }

  /**
   * PromotionalCampaign create
   */
  export type PromotionalCampaignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * The data needed to create a PromotionalCampaign.
     */
    data: XOR<PromotionalCampaignCreateInput, PromotionalCampaignUncheckedCreateInput>
  }

  /**
   * PromotionalCampaign createMany
   */
  export type PromotionalCampaignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PromotionalCampaigns.
     */
    data: PromotionalCampaignCreateManyInput | PromotionalCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromotionalCampaign update
   */
  export type PromotionalCampaignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * The data needed to update a PromotionalCampaign.
     */
    data: XOR<PromotionalCampaignUpdateInput, PromotionalCampaignUncheckedUpdateInput>
    /**
     * Choose, which PromotionalCampaign to update.
     */
    where: PromotionalCampaignWhereUniqueInput
  }

  /**
   * PromotionalCampaign updateMany
   */
  export type PromotionalCampaignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PromotionalCampaigns.
     */
    data: XOR<PromotionalCampaignUpdateManyMutationInput, PromotionalCampaignUncheckedUpdateManyInput>
    /**
     * Filter which PromotionalCampaigns to update
     */
    where?: PromotionalCampaignWhereInput
  }

  /**
   * PromotionalCampaign upsert
   */
  export type PromotionalCampaignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * The filter to search for the PromotionalCampaign to update in case it exists.
     */
    where: PromotionalCampaignWhereUniqueInput
    /**
     * In case the PromotionalCampaign found by the `where` argument doesn't exist, create a new PromotionalCampaign with this data.
     */
    create: XOR<PromotionalCampaignCreateInput, PromotionalCampaignUncheckedCreateInput>
    /**
     * In case the PromotionalCampaign was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromotionalCampaignUpdateInput, PromotionalCampaignUncheckedUpdateInput>
  }

  /**
   * PromotionalCampaign delete
   */
  export type PromotionalCampaignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
    /**
     * Filter which PromotionalCampaign to delete.
     */
    where: PromotionalCampaignWhereUniqueInput
  }

  /**
   * PromotionalCampaign deleteMany
   */
  export type PromotionalCampaignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromotionalCampaigns to delete
     */
    where?: PromotionalCampaignWhereInput
  }

  /**
   * PromotionalCampaign.products
   */
  export type PromotionalCampaign$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    where?: CampaignProductWhereInput
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    cursor?: CampaignProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CampaignProductScalarFieldEnum | CampaignProductScalarFieldEnum[]
  }

  /**
   * PromotionalCampaign.analytics
   */
  export type PromotionalCampaign$analyticsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    where?: CampaignAnalyticsWhereInput
    orderBy?: CampaignAnalyticsOrderByWithRelationInput | CampaignAnalyticsOrderByWithRelationInput[]
    cursor?: CampaignAnalyticsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CampaignAnalyticsScalarFieldEnum | CampaignAnalyticsScalarFieldEnum[]
  }

  /**
   * PromotionalCampaign without action
   */
  export type PromotionalCampaignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionalCampaign
     */
    select?: PromotionalCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionalCampaignInclude<ExtArgs> | null
  }


  /**
   * Model CampaignProduct
   */

  export type AggregateCampaignProduct = {
    _count: CampaignProductCountAggregateOutputType | null
    _avg: CampaignProductAvgAggregateOutputType | null
    _sum: CampaignProductSumAggregateOutputType | null
    _min: CampaignProductMinAggregateOutputType | null
    _max: CampaignProductMaxAggregateOutputType | null
  }

  export type CampaignProductAvgAggregateOutputType = {
    id: number | null
    campaignId: number | null
    productId: number | null
    sortOrder: number | null
  }

  export type CampaignProductSumAggregateOutputType = {
    id: number | null
    campaignId: number | null
    productId: number | null
    sortOrder: number | null
  }

  export type CampaignProductMinAggregateOutputType = {
    id: number | null
    campaignId: number | null
    productId: number | null
    sortOrder: number | null
  }

  export type CampaignProductMaxAggregateOutputType = {
    id: number | null
    campaignId: number | null
    productId: number | null
    sortOrder: number | null
  }

  export type CampaignProductCountAggregateOutputType = {
    id: number
    campaignId: number
    productId: number
    sortOrder: number
    _all: number
  }


  export type CampaignProductAvgAggregateInputType = {
    id?: true
    campaignId?: true
    productId?: true
    sortOrder?: true
  }

  export type CampaignProductSumAggregateInputType = {
    id?: true
    campaignId?: true
    productId?: true
    sortOrder?: true
  }

  export type CampaignProductMinAggregateInputType = {
    id?: true
    campaignId?: true
    productId?: true
    sortOrder?: true
  }

  export type CampaignProductMaxAggregateInputType = {
    id?: true
    campaignId?: true
    productId?: true
    sortOrder?: true
  }

  export type CampaignProductCountAggregateInputType = {
    id?: true
    campaignId?: true
    productId?: true
    sortOrder?: true
    _all?: true
  }

  export type CampaignProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CampaignProduct to aggregate.
     */
    where?: CampaignProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignProducts to fetch.
     */
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CampaignProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CampaignProducts
    **/
    _count?: true | CampaignProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CampaignProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CampaignProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CampaignProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CampaignProductMaxAggregateInputType
  }

  export type GetCampaignProductAggregateType<T extends CampaignProductAggregateArgs> = {
        [P in keyof T & keyof AggregateCampaignProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCampaignProduct[P]>
      : GetScalarType<T[P], AggregateCampaignProduct[P]>
  }




  export type CampaignProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampaignProductWhereInput
    orderBy?: CampaignProductOrderByWithAggregationInput | CampaignProductOrderByWithAggregationInput[]
    by: CampaignProductScalarFieldEnum[] | CampaignProductScalarFieldEnum
    having?: CampaignProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CampaignProductCountAggregateInputType | true
    _avg?: CampaignProductAvgAggregateInputType
    _sum?: CampaignProductSumAggregateInputType
    _min?: CampaignProductMinAggregateInputType
    _max?: CampaignProductMaxAggregateInputType
  }

  export type CampaignProductGroupByOutputType = {
    id: number
    campaignId: number
    productId: number
    sortOrder: number
    _count: CampaignProductCountAggregateOutputType | null
    _avg: CampaignProductAvgAggregateOutputType | null
    _sum: CampaignProductSumAggregateOutputType | null
    _min: CampaignProductMinAggregateOutputType | null
    _max: CampaignProductMaxAggregateOutputType | null
  }

  type GetCampaignProductGroupByPayload<T extends CampaignProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CampaignProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CampaignProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CampaignProductGroupByOutputType[P]>
            : GetScalarType<T[P], CampaignProductGroupByOutputType[P]>
        }
      >
    >


  export type CampaignProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    productId?: boolean
    sortOrder?: boolean
    campaign?: boolean | PromotionalCampaignDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["campaignProduct"]>


  export type CampaignProductSelectScalar = {
    id?: boolean
    campaignId?: boolean
    productId?: boolean
    sortOrder?: boolean
  }

  export type CampaignProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | PromotionalCampaignDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $CampaignProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CampaignProduct"
    objects: {
      campaign: Prisma.$PromotionalCampaignPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      campaignId: number
      productId: number
      sortOrder: number
    }, ExtArgs["result"]["campaignProduct"]>
    composites: {}
  }

  type CampaignProductGetPayload<S extends boolean | null | undefined | CampaignProductDefaultArgs> = $Result.GetResult<Prisma.$CampaignProductPayload, S>

  type CampaignProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CampaignProductFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CampaignProductCountAggregateInputType | true
    }

  export interface CampaignProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CampaignProduct'], meta: { name: 'CampaignProduct' } }
    /**
     * Find zero or one CampaignProduct that matches the filter.
     * @param {CampaignProductFindUniqueArgs} args - Arguments to find a CampaignProduct
     * @example
     * // Get one CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CampaignProductFindUniqueArgs>(args: SelectSubset<T, CampaignProductFindUniqueArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CampaignProduct that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CampaignProductFindUniqueOrThrowArgs} args - Arguments to find a CampaignProduct
     * @example
     * // Get one CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CampaignProductFindUniqueOrThrowArgs>(args: SelectSubset<T, CampaignProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CampaignProduct that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductFindFirstArgs} args - Arguments to find a CampaignProduct
     * @example
     * // Get one CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CampaignProductFindFirstArgs>(args?: SelectSubset<T, CampaignProductFindFirstArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CampaignProduct that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductFindFirstOrThrowArgs} args - Arguments to find a CampaignProduct
     * @example
     * // Get one CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CampaignProductFindFirstOrThrowArgs>(args?: SelectSubset<T, CampaignProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CampaignProducts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CampaignProducts
     * const campaignProducts = await prisma.campaignProduct.findMany()
     * 
     * // Get first 10 CampaignProducts
     * const campaignProducts = await prisma.campaignProduct.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const campaignProductWithIdOnly = await prisma.campaignProduct.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CampaignProductFindManyArgs>(args?: SelectSubset<T, CampaignProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CampaignProduct.
     * @param {CampaignProductCreateArgs} args - Arguments to create a CampaignProduct.
     * @example
     * // Create one CampaignProduct
     * const CampaignProduct = await prisma.campaignProduct.create({
     *   data: {
     *     // ... data to create a CampaignProduct
     *   }
     * })
     * 
     */
    create<T extends CampaignProductCreateArgs>(args: SelectSubset<T, CampaignProductCreateArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CampaignProducts.
     * @param {CampaignProductCreateManyArgs} args - Arguments to create many CampaignProducts.
     * @example
     * // Create many CampaignProducts
     * const campaignProduct = await prisma.campaignProduct.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CampaignProductCreateManyArgs>(args?: SelectSubset<T, CampaignProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a CampaignProduct.
     * @param {CampaignProductDeleteArgs} args - Arguments to delete one CampaignProduct.
     * @example
     * // Delete one CampaignProduct
     * const CampaignProduct = await prisma.campaignProduct.delete({
     *   where: {
     *     // ... filter to delete one CampaignProduct
     *   }
     * })
     * 
     */
    delete<T extends CampaignProductDeleteArgs>(args: SelectSubset<T, CampaignProductDeleteArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CampaignProduct.
     * @param {CampaignProductUpdateArgs} args - Arguments to update one CampaignProduct.
     * @example
     * // Update one CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CampaignProductUpdateArgs>(args: SelectSubset<T, CampaignProductUpdateArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CampaignProducts.
     * @param {CampaignProductDeleteManyArgs} args - Arguments to filter CampaignProducts to delete.
     * @example
     * // Delete a few CampaignProducts
     * const { count } = await prisma.campaignProduct.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CampaignProductDeleteManyArgs>(args?: SelectSubset<T, CampaignProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CampaignProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CampaignProducts
     * const campaignProduct = await prisma.campaignProduct.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CampaignProductUpdateManyArgs>(args: SelectSubset<T, CampaignProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CampaignProduct.
     * @param {CampaignProductUpsertArgs} args - Arguments to update or create a CampaignProduct.
     * @example
     * // Update or create a CampaignProduct
     * const campaignProduct = await prisma.campaignProduct.upsert({
     *   create: {
     *     // ... data to create a CampaignProduct
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CampaignProduct we want to update
     *   }
     * })
     */
    upsert<T extends CampaignProductUpsertArgs>(args: SelectSubset<T, CampaignProductUpsertArgs<ExtArgs>>): Prisma__CampaignProductClient<$Result.GetResult<Prisma.$CampaignProductPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CampaignProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductCountArgs} args - Arguments to filter CampaignProducts to count.
     * @example
     * // Count the number of CampaignProducts
     * const count = await prisma.campaignProduct.count({
     *   where: {
     *     // ... the filter for the CampaignProducts we want to count
     *   }
     * })
    **/
    count<T extends CampaignProductCountArgs>(
      args?: Subset<T, CampaignProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CampaignProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CampaignProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CampaignProductAggregateArgs>(args: Subset<T, CampaignProductAggregateArgs>): Prisma.PrismaPromise<GetCampaignProductAggregateType<T>>

    /**
     * Group by CampaignProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CampaignProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CampaignProductGroupByArgs['orderBy'] }
        : { orderBy?: CampaignProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CampaignProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampaignProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CampaignProduct model
   */
  readonly fields: CampaignProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CampaignProduct.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CampaignProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    campaign<T extends PromotionalCampaignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PromotionalCampaignDefaultArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CampaignProduct model
   */ 
  interface CampaignProductFieldRefs {
    readonly id: FieldRef<"CampaignProduct", 'Int'>
    readonly campaignId: FieldRef<"CampaignProduct", 'Int'>
    readonly productId: FieldRef<"CampaignProduct", 'Int'>
    readonly sortOrder: FieldRef<"CampaignProduct", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * CampaignProduct findUnique
   */
  export type CampaignProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter, which CampaignProduct to fetch.
     */
    where: CampaignProductWhereUniqueInput
  }

  /**
   * CampaignProduct findUniqueOrThrow
   */
  export type CampaignProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter, which CampaignProduct to fetch.
     */
    where: CampaignProductWhereUniqueInput
  }

  /**
   * CampaignProduct findFirst
   */
  export type CampaignProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter, which CampaignProduct to fetch.
     */
    where?: CampaignProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignProducts to fetch.
     */
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CampaignProducts.
     */
    cursor?: CampaignProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CampaignProducts.
     */
    distinct?: CampaignProductScalarFieldEnum | CampaignProductScalarFieldEnum[]
  }

  /**
   * CampaignProduct findFirstOrThrow
   */
  export type CampaignProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter, which CampaignProduct to fetch.
     */
    where?: CampaignProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignProducts to fetch.
     */
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CampaignProducts.
     */
    cursor?: CampaignProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CampaignProducts.
     */
    distinct?: CampaignProductScalarFieldEnum | CampaignProductScalarFieldEnum[]
  }

  /**
   * CampaignProduct findMany
   */
  export type CampaignProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter, which CampaignProducts to fetch.
     */
    where?: CampaignProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignProducts to fetch.
     */
    orderBy?: CampaignProductOrderByWithRelationInput | CampaignProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CampaignProducts.
     */
    cursor?: CampaignProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignProducts.
     */
    skip?: number
    distinct?: CampaignProductScalarFieldEnum | CampaignProductScalarFieldEnum[]
  }

  /**
   * CampaignProduct create
   */
  export type CampaignProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * The data needed to create a CampaignProduct.
     */
    data: XOR<CampaignProductCreateInput, CampaignProductUncheckedCreateInput>
  }

  /**
   * CampaignProduct createMany
   */
  export type CampaignProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CampaignProducts.
     */
    data: CampaignProductCreateManyInput | CampaignProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CampaignProduct update
   */
  export type CampaignProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * The data needed to update a CampaignProduct.
     */
    data: XOR<CampaignProductUpdateInput, CampaignProductUncheckedUpdateInput>
    /**
     * Choose, which CampaignProduct to update.
     */
    where: CampaignProductWhereUniqueInput
  }

  /**
   * CampaignProduct updateMany
   */
  export type CampaignProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CampaignProducts.
     */
    data: XOR<CampaignProductUpdateManyMutationInput, CampaignProductUncheckedUpdateManyInput>
    /**
     * Filter which CampaignProducts to update
     */
    where?: CampaignProductWhereInput
  }

  /**
   * CampaignProduct upsert
   */
  export type CampaignProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * The filter to search for the CampaignProduct to update in case it exists.
     */
    where: CampaignProductWhereUniqueInput
    /**
     * In case the CampaignProduct found by the `where` argument doesn't exist, create a new CampaignProduct with this data.
     */
    create: XOR<CampaignProductCreateInput, CampaignProductUncheckedCreateInput>
    /**
     * In case the CampaignProduct was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CampaignProductUpdateInput, CampaignProductUncheckedUpdateInput>
  }

  /**
   * CampaignProduct delete
   */
  export type CampaignProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
    /**
     * Filter which CampaignProduct to delete.
     */
    where: CampaignProductWhereUniqueInput
  }

  /**
   * CampaignProduct deleteMany
   */
  export type CampaignProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CampaignProducts to delete
     */
    where?: CampaignProductWhereInput
  }

  /**
   * CampaignProduct without action
   */
  export type CampaignProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignProduct
     */
    select?: CampaignProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignProductInclude<ExtArgs> | null
  }


  /**
   * Model CampaignAnalytics
   */

  export type AggregateCampaignAnalytics = {
    _count: CampaignAnalyticsCountAggregateOutputType | null
    _avg: CampaignAnalyticsAvgAggregateOutputType | null
    _sum: CampaignAnalyticsSumAggregateOutputType | null
    _min: CampaignAnalyticsMinAggregateOutputType | null
    _max: CampaignAnalyticsMaxAggregateOutputType | null
  }

  export type CampaignAnalyticsAvgAggregateOutputType = {
    id: number | null
    campaignId: number | null
    orderId: number | null
    revenue: number | null
  }

  export type CampaignAnalyticsSumAggregateOutputType = {
    id: number | null
    campaignId: number | null
    orderId: number | null
    revenue: number | null
  }

  export type CampaignAnalyticsMinAggregateOutputType = {
    id: number | null
    campaignId: number | null
    eventType: string | null
    sessionId: string | null
    zoneCode: string | null
    city: string | null
    orderId: number | null
    revenue: number | null
    createdAt: Date | null
  }

  export type CampaignAnalyticsMaxAggregateOutputType = {
    id: number | null
    campaignId: number | null
    eventType: string | null
    sessionId: string | null
    zoneCode: string | null
    city: string | null
    orderId: number | null
    revenue: number | null
    createdAt: Date | null
  }

  export type CampaignAnalyticsCountAggregateOutputType = {
    id: number
    campaignId: number
    eventType: number
    sessionId: number
    zoneCode: number
    city: number
    orderId: number
    revenue: number
    createdAt: number
    _all: number
  }


  export type CampaignAnalyticsAvgAggregateInputType = {
    id?: true
    campaignId?: true
    orderId?: true
    revenue?: true
  }

  export type CampaignAnalyticsSumAggregateInputType = {
    id?: true
    campaignId?: true
    orderId?: true
    revenue?: true
  }

  export type CampaignAnalyticsMinAggregateInputType = {
    id?: true
    campaignId?: true
    eventType?: true
    sessionId?: true
    zoneCode?: true
    city?: true
    orderId?: true
    revenue?: true
    createdAt?: true
  }

  export type CampaignAnalyticsMaxAggregateInputType = {
    id?: true
    campaignId?: true
    eventType?: true
    sessionId?: true
    zoneCode?: true
    city?: true
    orderId?: true
    revenue?: true
    createdAt?: true
  }

  export type CampaignAnalyticsCountAggregateInputType = {
    id?: true
    campaignId?: true
    eventType?: true
    sessionId?: true
    zoneCode?: true
    city?: true
    orderId?: true
    revenue?: true
    createdAt?: true
    _all?: true
  }

  export type CampaignAnalyticsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CampaignAnalytics to aggregate.
     */
    where?: CampaignAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignAnalytics to fetch.
     */
    orderBy?: CampaignAnalyticsOrderByWithRelationInput | CampaignAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CampaignAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CampaignAnalytics
    **/
    _count?: true | CampaignAnalyticsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CampaignAnalyticsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CampaignAnalyticsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CampaignAnalyticsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CampaignAnalyticsMaxAggregateInputType
  }

  export type GetCampaignAnalyticsAggregateType<T extends CampaignAnalyticsAggregateArgs> = {
        [P in keyof T & keyof AggregateCampaignAnalytics]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCampaignAnalytics[P]>
      : GetScalarType<T[P], AggregateCampaignAnalytics[P]>
  }




  export type CampaignAnalyticsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampaignAnalyticsWhereInput
    orderBy?: CampaignAnalyticsOrderByWithAggregationInput | CampaignAnalyticsOrderByWithAggregationInput[]
    by: CampaignAnalyticsScalarFieldEnum[] | CampaignAnalyticsScalarFieldEnum
    having?: CampaignAnalyticsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CampaignAnalyticsCountAggregateInputType | true
    _avg?: CampaignAnalyticsAvgAggregateInputType
    _sum?: CampaignAnalyticsSumAggregateInputType
    _min?: CampaignAnalyticsMinAggregateInputType
    _max?: CampaignAnalyticsMaxAggregateInputType
  }

  export type CampaignAnalyticsGroupByOutputType = {
    id: number
    campaignId: number
    eventType: string
    sessionId: string | null
    zoneCode: string | null
    city: string | null
    orderId: number | null
    revenue: number | null
    createdAt: Date
    _count: CampaignAnalyticsCountAggregateOutputType | null
    _avg: CampaignAnalyticsAvgAggregateOutputType | null
    _sum: CampaignAnalyticsSumAggregateOutputType | null
    _min: CampaignAnalyticsMinAggregateOutputType | null
    _max: CampaignAnalyticsMaxAggregateOutputType | null
  }

  type GetCampaignAnalyticsGroupByPayload<T extends CampaignAnalyticsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CampaignAnalyticsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CampaignAnalyticsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CampaignAnalyticsGroupByOutputType[P]>
            : GetScalarType<T[P], CampaignAnalyticsGroupByOutputType[P]>
        }
      >
    >


  export type CampaignAnalyticsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    eventType?: boolean
    sessionId?: boolean
    zoneCode?: boolean
    city?: boolean
    orderId?: boolean
    revenue?: boolean
    createdAt?: boolean
    campaign?: boolean | PromotionalCampaignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["campaignAnalytics"]>


  export type CampaignAnalyticsSelectScalar = {
    id?: boolean
    campaignId?: boolean
    eventType?: boolean
    sessionId?: boolean
    zoneCode?: boolean
    city?: boolean
    orderId?: boolean
    revenue?: boolean
    createdAt?: boolean
  }

  export type CampaignAnalyticsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | PromotionalCampaignDefaultArgs<ExtArgs>
  }

  export type $CampaignAnalyticsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CampaignAnalytics"
    objects: {
      campaign: Prisma.$PromotionalCampaignPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      campaignId: number
      eventType: string
      sessionId: string | null
      zoneCode: string | null
      city: string | null
      orderId: number | null
      revenue: number | null
      createdAt: Date
    }, ExtArgs["result"]["campaignAnalytics"]>
    composites: {}
  }

  type CampaignAnalyticsGetPayload<S extends boolean | null | undefined | CampaignAnalyticsDefaultArgs> = $Result.GetResult<Prisma.$CampaignAnalyticsPayload, S>

  type CampaignAnalyticsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CampaignAnalyticsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CampaignAnalyticsCountAggregateInputType | true
    }

  export interface CampaignAnalyticsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CampaignAnalytics'], meta: { name: 'CampaignAnalytics' } }
    /**
     * Find zero or one CampaignAnalytics that matches the filter.
     * @param {CampaignAnalyticsFindUniqueArgs} args - Arguments to find a CampaignAnalytics
     * @example
     * // Get one CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CampaignAnalyticsFindUniqueArgs>(args: SelectSubset<T, CampaignAnalyticsFindUniqueArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CampaignAnalytics that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CampaignAnalyticsFindUniqueOrThrowArgs} args - Arguments to find a CampaignAnalytics
     * @example
     * // Get one CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CampaignAnalyticsFindUniqueOrThrowArgs>(args: SelectSubset<T, CampaignAnalyticsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CampaignAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsFindFirstArgs} args - Arguments to find a CampaignAnalytics
     * @example
     * // Get one CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CampaignAnalyticsFindFirstArgs>(args?: SelectSubset<T, CampaignAnalyticsFindFirstArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CampaignAnalytics that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsFindFirstOrThrowArgs} args - Arguments to find a CampaignAnalytics
     * @example
     * // Get one CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CampaignAnalyticsFindFirstOrThrowArgs>(args?: SelectSubset<T, CampaignAnalyticsFindFirstOrThrowArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CampaignAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findMany()
     * 
     * // Get first 10 CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const campaignAnalyticsWithIdOnly = await prisma.campaignAnalytics.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CampaignAnalyticsFindManyArgs>(args?: SelectSubset<T, CampaignAnalyticsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CampaignAnalytics.
     * @param {CampaignAnalyticsCreateArgs} args - Arguments to create a CampaignAnalytics.
     * @example
     * // Create one CampaignAnalytics
     * const CampaignAnalytics = await prisma.campaignAnalytics.create({
     *   data: {
     *     // ... data to create a CampaignAnalytics
     *   }
     * })
     * 
     */
    create<T extends CampaignAnalyticsCreateArgs>(args: SelectSubset<T, CampaignAnalyticsCreateArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CampaignAnalytics.
     * @param {CampaignAnalyticsCreateManyArgs} args - Arguments to create many CampaignAnalytics.
     * @example
     * // Create many CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CampaignAnalyticsCreateManyArgs>(args?: SelectSubset<T, CampaignAnalyticsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a CampaignAnalytics.
     * @param {CampaignAnalyticsDeleteArgs} args - Arguments to delete one CampaignAnalytics.
     * @example
     * // Delete one CampaignAnalytics
     * const CampaignAnalytics = await prisma.campaignAnalytics.delete({
     *   where: {
     *     // ... filter to delete one CampaignAnalytics
     *   }
     * })
     * 
     */
    delete<T extends CampaignAnalyticsDeleteArgs>(args: SelectSubset<T, CampaignAnalyticsDeleteArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CampaignAnalytics.
     * @param {CampaignAnalyticsUpdateArgs} args - Arguments to update one CampaignAnalytics.
     * @example
     * // Update one CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CampaignAnalyticsUpdateArgs>(args: SelectSubset<T, CampaignAnalyticsUpdateArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CampaignAnalytics.
     * @param {CampaignAnalyticsDeleteManyArgs} args - Arguments to filter CampaignAnalytics to delete.
     * @example
     * // Delete a few CampaignAnalytics
     * const { count } = await prisma.campaignAnalytics.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CampaignAnalyticsDeleteManyArgs>(args?: SelectSubset<T, CampaignAnalyticsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CampaignAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CampaignAnalyticsUpdateManyArgs>(args: SelectSubset<T, CampaignAnalyticsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CampaignAnalytics.
     * @param {CampaignAnalyticsUpsertArgs} args - Arguments to update or create a CampaignAnalytics.
     * @example
     * // Update or create a CampaignAnalytics
     * const campaignAnalytics = await prisma.campaignAnalytics.upsert({
     *   create: {
     *     // ... data to create a CampaignAnalytics
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CampaignAnalytics we want to update
     *   }
     * })
     */
    upsert<T extends CampaignAnalyticsUpsertArgs>(args: SelectSubset<T, CampaignAnalyticsUpsertArgs<ExtArgs>>): Prisma__CampaignAnalyticsClient<$Result.GetResult<Prisma.$CampaignAnalyticsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CampaignAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsCountArgs} args - Arguments to filter CampaignAnalytics to count.
     * @example
     * // Count the number of CampaignAnalytics
     * const count = await prisma.campaignAnalytics.count({
     *   where: {
     *     // ... the filter for the CampaignAnalytics we want to count
     *   }
     * })
    **/
    count<T extends CampaignAnalyticsCountArgs>(
      args?: Subset<T, CampaignAnalyticsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CampaignAnalyticsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CampaignAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CampaignAnalyticsAggregateArgs>(args: Subset<T, CampaignAnalyticsAggregateArgs>): Prisma.PrismaPromise<GetCampaignAnalyticsAggregateType<T>>

    /**
     * Group by CampaignAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampaignAnalyticsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CampaignAnalyticsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CampaignAnalyticsGroupByArgs['orderBy'] }
        : { orderBy?: CampaignAnalyticsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CampaignAnalyticsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampaignAnalyticsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CampaignAnalytics model
   */
  readonly fields: CampaignAnalyticsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CampaignAnalytics.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CampaignAnalyticsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    campaign<T extends PromotionalCampaignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PromotionalCampaignDefaultArgs<ExtArgs>>): Prisma__PromotionalCampaignClient<$Result.GetResult<Prisma.$PromotionalCampaignPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CampaignAnalytics model
   */ 
  interface CampaignAnalyticsFieldRefs {
    readonly id: FieldRef<"CampaignAnalytics", 'Int'>
    readonly campaignId: FieldRef<"CampaignAnalytics", 'Int'>
    readonly eventType: FieldRef<"CampaignAnalytics", 'String'>
    readonly sessionId: FieldRef<"CampaignAnalytics", 'String'>
    readonly zoneCode: FieldRef<"CampaignAnalytics", 'String'>
    readonly city: FieldRef<"CampaignAnalytics", 'String'>
    readonly orderId: FieldRef<"CampaignAnalytics", 'Int'>
    readonly revenue: FieldRef<"CampaignAnalytics", 'Float'>
    readonly createdAt: FieldRef<"CampaignAnalytics", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CampaignAnalytics findUnique
   */
  export type CampaignAnalyticsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter, which CampaignAnalytics to fetch.
     */
    where: CampaignAnalyticsWhereUniqueInput
  }

  /**
   * CampaignAnalytics findUniqueOrThrow
   */
  export type CampaignAnalyticsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter, which CampaignAnalytics to fetch.
     */
    where: CampaignAnalyticsWhereUniqueInput
  }

  /**
   * CampaignAnalytics findFirst
   */
  export type CampaignAnalyticsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter, which CampaignAnalytics to fetch.
     */
    where?: CampaignAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignAnalytics to fetch.
     */
    orderBy?: CampaignAnalyticsOrderByWithRelationInput | CampaignAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CampaignAnalytics.
     */
    cursor?: CampaignAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CampaignAnalytics.
     */
    distinct?: CampaignAnalyticsScalarFieldEnum | CampaignAnalyticsScalarFieldEnum[]
  }

  /**
   * CampaignAnalytics findFirstOrThrow
   */
  export type CampaignAnalyticsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter, which CampaignAnalytics to fetch.
     */
    where?: CampaignAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignAnalytics to fetch.
     */
    orderBy?: CampaignAnalyticsOrderByWithRelationInput | CampaignAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CampaignAnalytics.
     */
    cursor?: CampaignAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CampaignAnalytics.
     */
    distinct?: CampaignAnalyticsScalarFieldEnum | CampaignAnalyticsScalarFieldEnum[]
  }

  /**
   * CampaignAnalytics findMany
   */
  export type CampaignAnalyticsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter, which CampaignAnalytics to fetch.
     */
    where?: CampaignAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CampaignAnalytics to fetch.
     */
    orderBy?: CampaignAnalyticsOrderByWithRelationInput | CampaignAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CampaignAnalytics.
     */
    cursor?: CampaignAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CampaignAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CampaignAnalytics.
     */
    skip?: number
    distinct?: CampaignAnalyticsScalarFieldEnum | CampaignAnalyticsScalarFieldEnum[]
  }

  /**
   * CampaignAnalytics create
   */
  export type CampaignAnalyticsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * The data needed to create a CampaignAnalytics.
     */
    data: XOR<CampaignAnalyticsCreateInput, CampaignAnalyticsUncheckedCreateInput>
  }

  /**
   * CampaignAnalytics createMany
   */
  export type CampaignAnalyticsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CampaignAnalytics.
     */
    data: CampaignAnalyticsCreateManyInput | CampaignAnalyticsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CampaignAnalytics update
   */
  export type CampaignAnalyticsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * The data needed to update a CampaignAnalytics.
     */
    data: XOR<CampaignAnalyticsUpdateInput, CampaignAnalyticsUncheckedUpdateInput>
    /**
     * Choose, which CampaignAnalytics to update.
     */
    where: CampaignAnalyticsWhereUniqueInput
  }

  /**
   * CampaignAnalytics updateMany
   */
  export type CampaignAnalyticsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CampaignAnalytics.
     */
    data: XOR<CampaignAnalyticsUpdateManyMutationInput, CampaignAnalyticsUncheckedUpdateManyInput>
    /**
     * Filter which CampaignAnalytics to update
     */
    where?: CampaignAnalyticsWhereInput
  }

  /**
   * CampaignAnalytics upsert
   */
  export type CampaignAnalyticsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * The filter to search for the CampaignAnalytics to update in case it exists.
     */
    where: CampaignAnalyticsWhereUniqueInput
    /**
     * In case the CampaignAnalytics found by the `where` argument doesn't exist, create a new CampaignAnalytics with this data.
     */
    create: XOR<CampaignAnalyticsCreateInput, CampaignAnalyticsUncheckedCreateInput>
    /**
     * In case the CampaignAnalytics was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CampaignAnalyticsUpdateInput, CampaignAnalyticsUncheckedUpdateInput>
  }

  /**
   * CampaignAnalytics delete
   */
  export type CampaignAnalyticsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
    /**
     * Filter which CampaignAnalytics to delete.
     */
    where: CampaignAnalyticsWhereUniqueInput
  }

  /**
   * CampaignAnalytics deleteMany
   */
  export type CampaignAnalyticsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CampaignAnalytics to delete
     */
    where?: CampaignAnalyticsWhereInput
  }

  /**
   * CampaignAnalytics without action
   */
  export type CampaignAnalyticsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampaignAnalytics
     */
    select?: CampaignAnalyticsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampaignAnalyticsInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ProductScalarFieldEnum: {
    id: 'id',
    name: 'name',
    category: 'category',
    tagline: 'tagline',
    basePrice: 'basePrice',
    unit: 'unit',
    image: 'image',
    badge: 'badge',
    comboPrice: 'comboPrice',
    comboLabel: 'comboLabel',
    cakeSizes: 'cakeSizes',
    packetSizes: 'packetSizes',
    packetPrices: 'packetPrices',
    isAvailable: 'isAvailable',
    sortOrder: 'sortOrder',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const PricingZoneScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PricingZoneScalarFieldEnum = (typeof PricingZoneScalarFieldEnum)[keyof typeof PricingZoneScalarFieldEnum]


  export const ZoneAreaScalarFieldEnum: {
    id: 'id',
    zoneId: 'zoneId',
    cityName: 'cityName',
    districtName: 'districtName',
    province: 'province',
    geometryKey: 'geometryKey',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ZoneAreaScalarFieldEnum = (typeof ZoneAreaScalarFieldEnum)[keyof typeof ZoneAreaScalarFieldEnum]


  export const ProductZonePriceScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    zoneId: 'zoneId',
    sellingPrice: 'sellingPrice',
    compareAtPrice: 'compareAtPrice',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductZonePriceScalarFieldEnum = (typeof ProductZonePriceScalarFieldEnum)[keyof typeof ProductZonePriceScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    customerName: 'customerName',
    customerPhone: 'customerPhone',
    address: 'address',
    deliveryCity: 'deliveryCity',
    zoneId: 'zoneId',
    totalAmount: 'totalAmount',
    deliveryFee: 'deliveryFee',
    orderMode: 'orderMode',
    status: 'status',
    items: 'items',
    notes: 'notes',
    createdAt: 'createdAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const StoreSettingsScalarFieldEnum: {
    id: 'id',
    storeName: 'storeName',
    phone: 'phone',
    secondaryPhone: 'secondaryPhone',
    whatsappNumber: 'whatsappNumber',
    email: 'email',
    address: 'address',
    openingHours: 'openingHours',
    facebookUrl: 'facebookUrl',
    instagramUrl: 'instagramUrl',
    tiktokUrl: 'tiktokUrl',
    deliveryFee: 'deliveryFee',
    announcement: 'announcement',
    heroBadge: 'heroBadge',
    heroTitle: 'heroTitle',
    heroSubtitle: 'heroSubtitle',
    heroProductId: 'heroProductId',
    specialties: 'specialties',
    logoUrl: 'logoUrl',
    faviconUrl: 'faviconUrl',
    adminPassword: 'adminPassword',
    fastfoodConfig: 'fastfoodConfig',
    prideBgImage: 'prideBgImage',
    heroDescription: 'heroDescription',
    heroBadge1: 'heroBadge1',
    heroBadge2: 'heroBadge2',
    heroBadge3: 'heroBadge3',
    prideBadge: 'prideBadge',
    prideTitle: 'prideTitle',
    prideDescription: 'prideDescription',
    prideButtonText: 'prideButtonText',
    prideSubtext: 'prideSubtext',
    prideRibbonHeading: 'prideRibbonHeading',
    trustStats: 'trustStats',
    barfiHeroBadge: 'barfiHeroBadge',
    barfiHeroTitle: 'barfiHeroTitle',
    barfiHeroSubtitle: 'barfiHeroSubtitle',
    barfiHeroDescription: 'barfiHeroDescription',
    barfiHeroImage: 'barfiHeroImage',
    barfiHeroBgImage: 'barfiHeroBgImage',
    barfiSecretBadge: 'barfiSecretBadge',
    barfiSecretTitle: 'barfiSecretTitle',
    sweetsHeroBadge: 'sweetsHeroBadge',
    sweetsHeroTitle: 'sweetsHeroTitle',
    sweetsHeroSubtitle: 'sweetsHeroSubtitle',
    sweetsHeroBgImage: 'sweetsHeroBgImage',
    bakeryHeroBadge: 'bakeryHeroBadge',
    bakeryHeroTitle: 'bakeryHeroTitle',
    bakeryHeroSubtitle: 'bakeryHeroSubtitle',
    bakeryHeroDescription: 'bakeryHeroDescription',
    bakeryHeroBgImage: 'bakeryHeroBgImage',
    cakesHeroBadge: 'cakesHeroBadge',
    cakesHeroTitle: 'cakesHeroTitle',
    cakesHeroSubtitle: 'cakesHeroSubtitle',
    cakesHeroBgImage: 'cakesHeroBgImage',
    fastfoodHeroBgImage: 'fastfoodHeroBgImage',
    contactHeroBadge: 'contactHeroBadge',
    contactHeroTitle: 'contactHeroTitle',
    contactHeroSubtitle: 'contactHeroSubtitle',
    footerDescription: 'footerDescription',
    footerNavTitle: 'footerNavTitle',
    footerDelicaciesTitle: 'footerDelicaciesTitle',
    footerDelicacies: 'footerDelicacies',
    footerStoreTitle: 'footerStoreTitle',
    categoryOrderMap: 'categoryOrderMap',
    mixMithaiPrice: 'mixMithaiPrice',
    updatedAt: 'updatedAt'
  };

  export type StoreSettingsScalarFieldEnum = (typeof StoreSettingsScalarFieldEnum)[keyof typeof StoreSettingsScalarFieldEnum]


  export const PushSubscriberScalarFieldEnum: {
    id: 'id',
    endpoint: 'endpoint',
    subscription: 'subscription',
    zone: 'zone',
    city: 'city',
    userAgent: 'userAgent',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PushSubscriberScalarFieldEnum = (typeof PushSubscriberScalarFieldEnum)[keyof typeof PushSubscriberScalarFieldEnum]


  export const PushNotificationScalarFieldEnum: {
    id: 'id',
    title: 'title',
    message: 'message',
    type: 'type',
    imageUrl: 'imageUrl',
    zone: 'zone',
    url: 'url',
    badgeText: 'badgeText',
    recipientsCount: 'recipientsCount',
    failedCount: 'failedCount',
    active: 'active',
    sentAt: 'sentAt',
    createdAt: 'createdAt'
  };

  export type PushNotificationScalarFieldEnum = (typeof PushNotificationScalarFieldEnum)[keyof typeof PushNotificationScalarFieldEnum]


  export const PromotionalCampaignScalarFieldEnum: {
    id: 'id',
    title: 'title',
    subtitle: 'subtitle',
    bannerImage: 'bannerImage',
    template: 'template',
    displayLocation: 'displayLocation',
    discountType: 'discountType',
    discountValue: 'discountValue',
    startDate: 'startDate',
    endDate: 'endDate',
    timezone: 'timezone',
    ctaText: 'ctaText',
    ctaDestination: 'ctaDestination',
    ctaUrl: 'ctaUrl',
    targetZones: 'targetZones',
    targetCities: 'targetCities',
    priority: 'priority',
    displayDelaySeconds: 'displayDelaySeconds',
    frequencyHours: 'frequencyHours',
    badgeText: 'badgeText',
    accentColor: 'accentColor',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PromotionalCampaignScalarFieldEnum = (typeof PromotionalCampaignScalarFieldEnum)[keyof typeof PromotionalCampaignScalarFieldEnum]


  export const CampaignProductScalarFieldEnum: {
    id: 'id',
    campaignId: 'campaignId',
    productId: 'productId',
    sortOrder: 'sortOrder'
  };

  export type CampaignProductScalarFieldEnum = (typeof CampaignProductScalarFieldEnum)[keyof typeof CampaignProductScalarFieldEnum]


  export const CampaignAnalyticsScalarFieldEnum: {
    id: 'id',
    campaignId: 'campaignId',
    eventType: 'eventType',
    sessionId: 'sessionId',
    zoneCode: 'zoneCode',
    city: 'city',
    orderId: 'orderId',
    revenue: 'revenue',
    createdAt: 'createdAt'
  };

  export type CampaignAnalyticsScalarFieldEnum = (typeof CampaignAnalyticsScalarFieldEnum)[keyof typeof CampaignAnalyticsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    
  /**
   * Deep Input Types
   */


  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: IntFilter<"Product"> | number
    name?: StringFilter<"Product"> | string
    category?: StringFilter<"Product"> | string
    tagline?: StringNullableFilter<"Product"> | string | null
    basePrice?: FloatFilter<"Product"> | number
    unit?: StringFilter<"Product"> | string
    image?: StringFilter<"Product"> | string
    badge?: StringNullableFilter<"Product"> | string | null
    comboPrice?: FloatNullableFilter<"Product"> | number | null
    comboLabel?: StringNullableFilter<"Product"> | string | null
    cakeSizes?: StringNullableFilter<"Product"> | string | null
    packetSizes?: StringNullableFilter<"Product"> | string | null
    packetPrices?: JsonNullableFilter<"Product">
    isAvailable?: BoolFilter<"Product"> | boolean
    sortOrder?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    zonePrices?: ProductZonePriceListRelationFilter
    campaigns?: CampaignProductListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    tagline?: SortOrderInput | SortOrder
    basePrice?: SortOrder
    unit?: SortOrder
    image?: SortOrder
    badge?: SortOrderInput | SortOrder
    comboPrice?: SortOrderInput | SortOrder
    comboLabel?: SortOrderInput | SortOrder
    cakeSizes?: SortOrderInput | SortOrder
    packetSizes?: SortOrderInput | SortOrder
    packetPrices?: SortOrderInput | SortOrder
    isAvailable?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zonePrices?: ProductZonePriceOrderByRelationAggregateInput
    campaigns?: CampaignProductOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    category?: StringFilter<"Product"> | string
    tagline?: StringNullableFilter<"Product"> | string | null
    basePrice?: FloatFilter<"Product"> | number
    unit?: StringFilter<"Product"> | string
    image?: StringFilter<"Product"> | string
    badge?: StringNullableFilter<"Product"> | string | null
    comboPrice?: FloatNullableFilter<"Product"> | number | null
    comboLabel?: StringNullableFilter<"Product"> | string | null
    cakeSizes?: StringNullableFilter<"Product"> | string | null
    packetSizes?: StringNullableFilter<"Product"> | string | null
    packetPrices?: JsonNullableFilter<"Product">
    isAvailable?: BoolFilter<"Product"> | boolean
    sortOrder?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    zonePrices?: ProductZonePriceListRelationFilter
    campaigns?: CampaignProductListRelationFilter
  }, "id">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    tagline?: SortOrderInput | SortOrder
    basePrice?: SortOrder
    unit?: SortOrder
    image?: SortOrder
    badge?: SortOrderInput | SortOrder
    comboPrice?: SortOrderInput | SortOrder
    comboLabel?: SortOrderInput | SortOrder
    cakeSizes?: SortOrderInput | SortOrder
    packetSizes?: SortOrderInput | SortOrder
    packetPrices?: SortOrderInput | SortOrder
    isAvailable?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Product"> | number
    name?: StringWithAggregatesFilter<"Product"> | string
    category?: StringWithAggregatesFilter<"Product"> | string
    tagline?: StringNullableWithAggregatesFilter<"Product"> | string | null
    basePrice?: FloatWithAggregatesFilter<"Product"> | number
    unit?: StringWithAggregatesFilter<"Product"> | string
    image?: StringWithAggregatesFilter<"Product"> | string
    badge?: StringNullableWithAggregatesFilter<"Product"> | string | null
    comboPrice?: FloatNullableWithAggregatesFilter<"Product"> | number | null
    comboLabel?: StringNullableWithAggregatesFilter<"Product"> | string | null
    cakeSizes?: StringNullableWithAggregatesFilter<"Product"> | string | null
    packetSizes?: StringNullableWithAggregatesFilter<"Product"> | string | null
    packetPrices?: JsonNullableWithAggregatesFilter<"Product">
    isAvailable?: BoolWithAggregatesFilter<"Product"> | boolean
    sortOrder?: IntWithAggregatesFilter<"Product"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type PricingZoneWhereInput = {
    AND?: PricingZoneWhereInput | PricingZoneWhereInput[]
    OR?: PricingZoneWhereInput[]
    NOT?: PricingZoneWhereInput | PricingZoneWhereInput[]
    id?: IntFilter<"PricingZone"> | number
    code?: StringFilter<"PricingZone"> | string
    name?: StringFilter<"PricingZone"> | string
    description?: StringNullableFilter<"PricingZone"> | string | null
    isActive?: BoolFilter<"PricingZone"> | boolean
    createdAt?: DateTimeFilter<"PricingZone"> | Date | string
    updatedAt?: DateTimeFilter<"PricingZone"> | Date | string
    areas?: ZoneAreaListRelationFilter
    prices?: ProductZonePriceListRelationFilter
  }

  export type PricingZoneOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    areas?: ZoneAreaOrderByRelationAggregateInput
    prices?: ProductZonePriceOrderByRelationAggregateInput
  }

  export type PricingZoneWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: PricingZoneWhereInput | PricingZoneWhereInput[]
    OR?: PricingZoneWhereInput[]
    NOT?: PricingZoneWhereInput | PricingZoneWhereInput[]
    name?: StringFilter<"PricingZone"> | string
    description?: StringNullableFilter<"PricingZone"> | string | null
    isActive?: BoolFilter<"PricingZone"> | boolean
    createdAt?: DateTimeFilter<"PricingZone"> | Date | string
    updatedAt?: DateTimeFilter<"PricingZone"> | Date | string
    areas?: ZoneAreaListRelationFilter
    prices?: ProductZonePriceListRelationFilter
  }, "id" | "code">

  export type PricingZoneOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PricingZoneCountOrderByAggregateInput
    _avg?: PricingZoneAvgOrderByAggregateInput
    _max?: PricingZoneMaxOrderByAggregateInput
    _min?: PricingZoneMinOrderByAggregateInput
    _sum?: PricingZoneSumOrderByAggregateInput
  }

  export type PricingZoneScalarWhereWithAggregatesInput = {
    AND?: PricingZoneScalarWhereWithAggregatesInput | PricingZoneScalarWhereWithAggregatesInput[]
    OR?: PricingZoneScalarWhereWithAggregatesInput[]
    NOT?: PricingZoneScalarWhereWithAggregatesInput | PricingZoneScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PricingZone"> | number
    code?: StringWithAggregatesFilter<"PricingZone"> | string
    name?: StringWithAggregatesFilter<"PricingZone"> | string
    description?: StringNullableWithAggregatesFilter<"PricingZone"> | string | null
    isActive?: BoolWithAggregatesFilter<"PricingZone"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PricingZone"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PricingZone"> | Date | string
  }

  export type ZoneAreaWhereInput = {
    AND?: ZoneAreaWhereInput | ZoneAreaWhereInput[]
    OR?: ZoneAreaWhereInput[]
    NOT?: ZoneAreaWhereInput | ZoneAreaWhereInput[]
    id?: IntFilter<"ZoneArea"> | number
    zoneId?: IntFilter<"ZoneArea"> | number
    cityName?: StringFilter<"ZoneArea"> | string
    districtName?: StringNullableFilter<"ZoneArea"> | string | null
    province?: StringFilter<"ZoneArea"> | string
    geometryKey?: StringNullableFilter<"ZoneArea"> | string | null
    isActive?: BoolFilter<"ZoneArea"> | boolean
    createdAt?: DateTimeFilter<"ZoneArea"> | Date | string
    updatedAt?: DateTimeFilter<"ZoneArea"> | Date | string
    zone?: XOR<PricingZoneRelationFilter, PricingZoneWhereInput>
  }

  export type ZoneAreaOrderByWithRelationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    cityName?: SortOrder
    districtName?: SortOrderInput | SortOrder
    province?: SortOrder
    geometryKey?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zone?: PricingZoneOrderByWithRelationInput
  }

  export type ZoneAreaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    cityName?: string
    AND?: ZoneAreaWhereInput | ZoneAreaWhereInput[]
    OR?: ZoneAreaWhereInput[]
    NOT?: ZoneAreaWhereInput | ZoneAreaWhereInput[]
    zoneId?: IntFilter<"ZoneArea"> | number
    districtName?: StringNullableFilter<"ZoneArea"> | string | null
    province?: StringFilter<"ZoneArea"> | string
    geometryKey?: StringNullableFilter<"ZoneArea"> | string | null
    isActive?: BoolFilter<"ZoneArea"> | boolean
    createdAt?: DateTimeFilter<"ZoneArea"> | Date | string
    updatedAt?: DateTimeFilter<"ZoneArea"> | Date | string
    zone?: XOR<PricingZoneRelationFilter, PricingZoneWhereInput>
  }, "id" | "cityName">

  export type ZoneAreaOrderByWithAggregationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    cityName?: SortOrder
    districtName?: SortOrderInput | SortOrder
    province?: SortOrder
    geometryKey?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ZoneAreaCountOrderByAggregateInput
    _avg?: ZoneAreaAvgOrderByAggregateInput
    _max?: ZoneAreaMaxOrderByAggregateInput
    _min?: ZoneAreaMinOrderByAggregateInput
    _sum?: ZoneAreaSumOrderByAggregateInput
  }

  export type ZoneAreaScalarWhereWithAggregatesInput = {
    AND?: ZoneAreaScalarWhereWithAggregatesInput | ZoneAreaScalarWhereWithAggregatesInput[]
    OR?: ZoneAreaScalarWhereWithAggregatesInput[]
    NOT?: ZoneAreaScalarWhereWithAggregatesInput | ZoneAreaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ZoneArea"> | number
    zoneId?: IntWithAggregatesFilter<"ZoneArea"> | number
    cityName?: StringWithAggregatesFilter<"ZoneArea"> | string
    districtName?: StringNullableWithAggregatesFilter<"ZoneArea"> | string | null
    province?: StringWithAggregatesFilter<"ZoneArea"> | string
    geometryKey?: StringNullableWithAggregatesFilter<"ZoneArea"> | string | null
    isActive?: BoolWithAggregatesFilter<"ZoneArea"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ZoneArea"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ZoneArea"> | Date | string
  }

  export type ProductZonePriceWhereInput = {
    AND?: ProductZonePriceWhereInput | ProductZonePriceWhereInput[]
    OR?: ProductZonePriceWhereInput[]
    NOT?: ProductZonePriceWhereInput | ProductZonePriceWhereInput[]
    id?: IntFilter<"ProductZonePrice"> | number
    productId?: IntFilter<"ProductZonePrice"> | number
    zoneId?: IntFilter<"ProductZonePrice"> | number
    sellingPrice?: FloatFilter<"ProductZonePrice"> | number
    compareAtPrice?: FloatNullableFilter<"ProductZonePrice"> | number | null
    isActive?: BoolFilter<"ProductZonePrice"> | boolean
    createdAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
    updatedAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    zone?: XOR<PricingZoneRelationFilter, PricingZoneWhereInput>
  }

  export type ProductZonePriceOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    zone?: PricingZoneOrderByWithRelationInput
  }

  export type ProductZonePriceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    productId_zoneId?: ProductZonePriceProductIdZoneIdCompoundUniqueInput
    AND?: ProductZonePriceWhereInput | ProductZonePriceWhereInput[]
    OR?: ProductZonePriceWhereInput[]
    NOT?: ProductZonePriceWhereInput | ProductZonePriceWhereInput[]
    productId?: IntFilter<"ProductZonePrice"> | number
    zoneId?: IntFilter<"ProductZonePrice"> | number
    sellingPrice?: FloatFilter<"ProductZonePrice"> | number
    compareAtPrice?: FloatNullableFilter<"ProductZonePrice"> | number | null
    isActive?: BoolFilter<"ProductZonePrice"> | boolean
    createdAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
    updatedAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    zone?: XOR<PricingZoneRelationFilter, PricingZoneWhereInput>
  }, "id" | "productId_zoneId">

  export type ProductZonePriceOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductZonePriceCountOrderByAggregateInput
    _avg?: ProductZonePriceAvgOrderByAggregateInput
    _max?: ProductZonePriceMaxOrderByAggregateInput
    _min?: ProductZonePriceMinOrderByAggregateInput
    _sum?: ProductZonePriceSumOrderByAggregateInput
  }

  export type ProductZonePriceScalarWhereWithAggregatesInput = {
    AND?: ProductZonePriceScalarWhereWithAggregatesInput | ProductZonePriceScalarWhereWithAggregatesInput[]
    OR?: ProductZonePriceScalarWhereWithAggregatesInput[]
    NOT?: ProductZonePriceScalarWhereWithAggregatesInput | ProductZonePriceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ProductZonePrice"> | number
    productId?: IntWithAggregatesFilter<"ProductZonePrice"> | number
    zoneId?: IntWithAggregatesFilter<"ProductZonePrice"> | number
    sellingPrice?: FloatWithAggregatesFilter<"ProductZonePrice"> | number
    compareAtPrice?: FloatNullableWithAggregatesFilter<"ProductZonePrice"> | number | null
    isActive?: BoolWithAggregatesFilter<"ProductZonePrice"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ProductZonePrice"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProductZonePrice"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: IntFilter<"Order"> | number
    customerName?: StringFilter<"Order"> | string
    customerPhone?: StringFilter<"Order"> | string
    address?: StringFilter<"Order"> | string
    deliveryCity?: StringNullableFilter<"Order"> | string | null
    zoneId?: StringNullableFilter<"Order"> | string | null
    totalAmount?: FloatFilter<"Order"> | number
    deliveryFee?: FloatFilter<"Order"> | number
    orderMode?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    items?: JsonFilter<"Order">
    notes?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    customerName?: SortOrder
    customerPhone?: SortOrder
    address?: SortOrder
    deliveryCity?: SortOrderInput | SortOrder
    zoneId?: SortOrderInput | SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
    orderMode?: SortOrder
    status?: SortOrder
    items?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    customerName?: StringFilter<"Order"> | string
    customerPhone?: StringFilter<"Order"> | string
    address?: StringFilter<"Order"> | string
    deliveryCity?: StringNullableFilter<"Order"> | string | null
    zoneId?: StringNullableFilter<"Order"> | string | null
    totalAmount?: FloatFilter<"Order"> | number
    deliveryFee?: FloatFilter<"Order"> | number
    orderMode?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    items?: JsonFilter<"Order">
    notes?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
  }, "id">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    customerName?: SortOrder
    customerPhone?: SortOrder
    address?: SortOrder
    deliveryCity?: SortOrderInput | SortOrder
    zoneId?: SortOrderInput | SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
    orderMode?: SortOrder
    status?: SortOrder
    items?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Order"> | number
    customerName?: StringWithAggregatesFilter<"Order"> | string
    customerPhone?: StringWithAggregatesFilter<"Order"> | string
    address?: StringWithAggregatesFilter<"Order"> | string
    deliveryCity?: StringNullableWithAggregatesFilter<"Order"> | string | null
    zoneId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    totalAmount?: FloatWithAggregatesFilter<"Order"> | number
    deliveryFee?: FloatWithAggregatesFilter<"Order"> | number
    orderMode?: StringWithAggregatesFilter<"Order"> | string
    status?: StringWithAggregatesFilter<"Order"> | string
    items?: JsonWithAggregatesFilter<"Order">
    notes?: StringNullableWithAggregatesFilter<"Order"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type StoreSettingsWhereInput = {
    AND?: StoreSettingsWhereInput | StoreSettingsWhereInput[]
    OR?: StoreSettingsWhereInput[]
    NOT?: StoreSettingsWhereInput | StoreSettingsWhereInput[]
    id?: IntFilter<"StoreSettings"> | number
    storeName?: StringFilter<"StoreSettings"> | string
    phone?: StringFilter<"StoreSettings"> | string
    secondaryPhone?: StringFilter<"StoreSettings"> | string
    whatsappNumber?: StringFilter<"StoreSettings"> | string
    email?: StringFilter<"StoreSettings"> | string
    address?: StringFilter<"StoreSettings"> | string
    openingHours?: StringFilter<"StoreSettings"> | string
    facebookUrl?: StringFilter<"StoreSettings"> | string
    instagramUrl?: StringFilter<"StoreSettings"> | string
    tiktokUrl?: StringFilter<"StoreSettings"> | string
    deliveryFee?: FloatFilter<"StoreSettings"> | number
    announcement?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    heroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    heroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    heroProductId?: IntNullableFilter<"StoreSettings"> | number | null
    specialties?: JsonNullableFilter<"StoreSettings">
    logoUrl?: StringNullableFilter<"StoreSettings"> | string | null
    faviconUrl?: StringNullableFilter<"StoreSettings"> | string | null
    adminPassword?: StringNullableFilter<"StoreSettings"> | string | null
    fastfoodConfig?: JsonNullableFilter<"StoreSettings">
    prideBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    heroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge1?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge2?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge3?: StringNullableFilter<"StoreSettings"> | string | null
    prideBadge?: StringNullableFilter<"StoreSettings"> | string | null
    prideTitle?: StringNullableFilter<"StoreSettings"> | string | null
    prideDescription?: StringNullableFilter<"StoreSettings"> | string | null
    prideButtonText?: StringNullableFilter<"StoreSettings"> | string | null
    prideSubtext?: StringNullableFilter<"StoreSettings"> | string | null
    prideRibbonHeading?: StringNullableFilter<"StoreSettings"> | string | null
    trustStats?: JsonNullableFilter<"StoreSettings">
    barfiHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroImage?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    barfiSecretBadge?: StringNullableFilter<"StoreSettings"> | string | null
    barfiSecretTitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    fastfoodHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDescription?: StringNullableFilter<"StoreSettings"> | string | null
    footerNavTitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDelicaciesTitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDelicacies?: JsonNullableFilter<"StoreSettings">
    footerStoreTitle?: StringNullableFilter<"StoreSettings"> | string | null
    categoryOrderMap?: JsonNullableFilter<"StoreSettings">
    mixMithaiPrice?: FloatNullableFilter<"StoreSettings"> | number | null
    updatedAt?: DateTimeFilter<"StoreSettings"> | Date | string
  }

  export type StoreSettingsOrderByWithRelationInput = {
    id?: SortOrder
    storeName?: SortOrder
    phone?: SortOrder
    secondaryPhone?: SortOrder
    whatsappNumber?: SortOrder
    email?: SortOrder
    address?: SortOrder
    openingHours?: SortOrder
    facebookUrl?: SortOrder
    instagramUrl?: SortOrder
    tiktokUrl?: SortOrder
    deliveryFee?: SortOrder
    announcement?: SortOrderInput | SortOrder
    heroBadge?: SortOrderInput | SortOrder
    heroTitle?: SortOrderInput | SortOrder
    heroSubtitle?: SortOrderInput | SortOrder
    heroProductId?: SortOrderInput | SortOrder
    specialties?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    faviconUrl?: SortOrderInput | SortOrder
    adminPassword?: SortOrderInput | SortOrder
    fastfoodConfig?: SortOrderInput | SortOrder
    prideBgImage?: SortOrderInput | SortOrder
    heroDescription?: SortOrderInput | SortOrder
    heroBadge1?: SortOrderInput | SortOrder
    heroBadge2?: SortOrderInput | SortOrder
    heroBadge3?: SortOrderInput | SortOrder
    prideBadge?: SortOrderInput | SortOrder
    prideTitle?: SortOrderInput | SortOrder
    prideDescription?: SortOrderInput | SortOrder
    prideButtonText?: SortOrderInput | SortOrder
    prideSubtext?: SortOrderInput | SortOrder
    prideRibbonHeading?: SortOrderInput | SortOrder
    trustStats?: SortOrderInput | SortOrder
    barfiHeroBadge?: SortOrderInput | SortOrder
    barfiHeroTitle?: SortOrderInput | SortOrder
    barfiHeroSubtitle?: SortOrderInput | SortOrder
    barfiHeroDescription?: SortOrderInput | SortOrder
    barfiHeroImage?: SortOrderInput | SortOrder
    barfiHeroBgImage?: SortOrderInput | SortOrder
    barfiSecretBadge?: SortOrderInput | SortOrder
    barfiSecretTitle?: SortOrderInput | SortOrder
    sweetsHeroBadge?: SortOrderInput | SortOrder
    sweetsHeroTitle?: SortOrderInput | SortOrder
    sweetsHeroSubtitle?: SortOrderInput | SortOrder
    sweetsHeroBgImage?: SortOrderInput | SortOrder
    bakeryHeroBadge?: SortOrderInput | SortOrder
    bakeryHeroTitle?: SortOrderInput | SortOrder
    bakeryHeroSubtitle?: SortOrderInput | SortOrder
    bakeryHeroDescription?: SortOrderInput | SortOrder
    bakeryHeroBgImage?: SortOrderInput | SortOrder
    cakesHeroBadge?: SortOrderInput | SortOrder
    cakesHeroTitle?: SortOrderInput | SortOrder
    cakesHeroSubtitle?: SortOrderInput | SortOrder
    cakesHeroBgImage?: SortOrderInput | SortOrder
    fastfoodHeroBgImage?: SortOrderInput | SortOrder
    contactHeroBadge?: SortOrderInput | SortOrder
    contactHeroTitle?: SortOrderInput | SortOrder
    contactHeroSubtitle?: SortOrderInput | SortOrder
    footerDescription?: SortOrderInput | SortOrder
    footerNavTitle?: SortOrderInput | SortOrder
    footerDelicaciesTitle?: SortOrderInput | SortOrder
    footerDelicacies?: SortOrderInput | SortOrder
    footerStoreTitle?: SortOrderInput | SortOrder
    categoryOrderMap?: SortOrderInput | SortOrder
    mixMithaiPrice?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
  }

  export type StoreSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: StoreSettingsWhereInput | StoreSettingsWhereInput[]
    OR?: StoreSettingsWhereInput[]
    NOT?: StoreSettingsWhereInput | StoreSettingsWhereInput[]
    storeName?: StringFilter<"StoreSettings"> | string
    phone?: StringFilter<"StoreSettings"> | string
    secondaryPhone?: StringFilter<"StoreSettings"> | string
    whatsappNumber?: StringFilter<"StoreSettings"> | string
    email?: StringFilter<"StoreSettings"> | string
    address?: StringFilter<"StoreSettings"> | string
    openingHours?: StringFilter<"StoreSettings"> | string
    facebookUrl?: StringFilter<"StoreSettings"> | string
    instagramUrl?: StringFilter<"StoreSettings"> | string
    tiktokUrl?: StringFilter<"StoreSettings"> | string
    deliveryFee?: FloatFilter<"StoreSettings"> | number
    announcement?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    heroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    heroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    heroProductId?: IntNullableFilter<"StoreSettings"> | number | null
    specialties?: JsonNullableFilter<"StoreSettings">
    logoUrl?: StringNullableFilter<"StoreSettings"> | string | null
    faviconUrl?: StringNullableFilter<"StoreSettings"> | string | null
    adminPassword?: StringNullableFilter<"StoreSettings"> | string | null
    fastfoodConfig?: JsonNullableFilter<"StoreSettings">
    prideBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    heroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge1?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge2?: StringNullableFilter<"StoreSettings"> | string | null
    heroBadge3?: StringNullableFilter<"StoreSettings"> | string | null
    prideBadge?: StringNullableFilter<"StoreSettings"> | string | null
    prideTitle?: StringNullableFilter<"StoreSettings"> | string | null
    prideDescription?: StringNullableFilter<"StoreSettings"> | string | null
    prideButtonText?: StringNullableFilter<"StoreSettings"> | string | null
    prideSubtext?: StringNullableFilter<"StoreSettings"> | string | null
    prideRibbonHeading?: StringNullableFilter<"StoreSettings"> | string | null
    trustStats?: JsonNullableFilter<"StoreSettings">
    barfiHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroImage?: StringNullableFilter<"StoreSettings"> | string | null
    barfiHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    barfiSecretBadge?: StringNullableFilter<"StoreSettings"> | string | null
    barfiSecretTitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    sweetsHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroDescription?: StringNullableFilter<"StoreSettings"> | string | null
    bakeryHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    cakesHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    fastfoodHeroBgImage?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroBadge?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroTitle?: StringNullableFilter<"StoreSettings"> | string | null
    contactHeroSubtitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDescription?: StringNullableFilter<"StoreSettings"> | string | null
    footerNavTitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDelicaciesTitle?: StringNullableFilter<"StoreSettings"> | string | null
    footerDelicacies?: JsonNullableFilter<"StoreSettings">
    footerStoreTitle?: StringNullableFilter<"StoreSettings"> | string | null
    categoryOrderMap?: JsonNullableFilter<"StoreSettings">
    mixMithaiPrice?: FloatNullableFilter<"StoreSettings"> | number | null
    updatedAt?: DateTimeFilter<"StoreSettings"> | Date | string
  }, "id">

  export type StoreSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    storeName?: SortOrder
    phone?: SortOrder
    secondaryPhone?: SortOrder
    whatsappNumber?: SortOrder
    email?: SortOrder
    address?: SortOrder
    openingHours?: SortOrder
    facebookUrl?: SortOrder
    instagramUrl?: SortOrder
    tiktokUrl?: SortOrder
    deliveryFee?: SortOrder
    announcement?: SortOrderInput | SortOrder
    heroBadge?: SortOrderInput | SortOrder
    heroTitle?: SortOrderInput | SortOrder
    heroSubtitle?: SortOrderInput | SortOrder
    heroProductId?: SortOrderInput | SortOrder
    specialties?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    faviconUrl?: SortOrderInput | SortOrder
    adminPassword?: SortOrderInput | SortOrder
    fastfoodConfig?: SortOrderInput | SortOrder
    prideBgImage?: SortOrderInput | SortOrder
    heroDescription?: SortOrderInput | SortOrder
    heroBadge1?: SortOrderInput | SortOrder
    heroBadge2?: SortOrderInput | SortOrder
    heroBadge3?: SortOrderInput | SortOrder
    prideBadge?: SortOrderInput | SortOrder
    prideTitle?: SortOrderInput | SortOrder
    prideDescription?: SortOrderInput | SortOrder
    prideButtonText?: SortOrderInput | SortOrder
    prideSubtext?: SortOrderInput | SortOrder
    prideRibbonHeading?: SortOrderInput | SortOrder
    trustStats?: SortOrderInput | SortOrder
    barfiHeroBadge?: SortOrderInput | SortOrder
    barfiHeroTitle?: SortOrderInput | SortOrder
    barfiHeroSubtitle?: SortOrderInput | SortOrder
    barfiHeroDescription?: SortOrderInput | SortOrder
    barfiHeroImage?: SortOrderInput | SortOrder
    barfiHeroBgImage?: SortOrderInput | SortOrder
    barfiSecretBadge?: SortOrderInput | SortOrder
    barfiSecretTitle?: SortOrderInput | SortOrder
    sweetsHeroBadge?: SortOrderInput | SortOrder
    sweetsHeroTitle?: SortOrderInput | SortOrder
    sweetsHeroSubtitle?: SortOrderInput | SortOrder
    sweetsHeroBgImage?: SortOrderInput | SortOrder
    bakeryHeroBadge?: SortOrderInput | SortOrder
    bakeryHeroTitle?: SortOrderInput | SortOrder
    bakeryHeroSubtitle?: SortOrderInput | SortOrder
    bakeryHeroDescription?: SortOrderInput | SortOrder
    bakeryHeroBgImage?: SortOrderInput | SortOrder
    cakesHeroBadge?: SortOrderInput | SortOrder
    cakesHeroTitle?: SortOrderInput | SortOrder
    cakesHeroSubtitle?: SortOrderInput | SortOrder
    cakesHeroBgImage?: SortOrderInput | SortOrder
    fastfoodHeroBgImage?: SortOrderInput | SortOrder
    contactHeroBadge?: SortOrderInput | SortOrder
    contactHeroTitle?: SortOrderInput | SortOrder
    contactHeroSubtitle?: SortOrderInput | SortOrder
    footerDescription?: SortOrderInput | SortOrder
    footerNavTitle?: SortOrderInput | SortOrder
    footerDelicaciesTitle?: SortOrderInput | SortOrder
    footerDelicacies?: SortOrderInput | SortOrder
    footerStoreTitle?: SortOrderInput | SortOrder
    categoryOrderMap?: SortOrderInput | SortOrder
    mixMithaiPrice?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: StoreSettingsCountOrderByAggregateInput
    _avg?: StoreSettingsAvgOrderByAggregateInput
    _max?: StoreSettingsMaxOrderByAggregateInput
    _min?: StoreSettingsMinOrderByAggregateInput
    _sum?: StoreSettingsSumOrderByAggregateInput
  }

  export type StoreSettingsScalarWhereWithAggregatesInput = {
    AND?: StoreSettingsScalarWhereWithAggregatesInput | StoreSettingsScalarWhereWithAggregatesInput[]
    OR?: StoreSettingsScalarWhereWithAggregatesInput[]
    NOT?: StoreSettingsScalarWhereWithAggregatesInput | StoreSettingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"StoreSettings"> | number
    storeName?: StringWithAggregatesFilter<"StoreSettings"> | string
    phone?: StringWithAggregatesFilter<"StoreSettings"> | string
    secondaryPhone?: StringWithAggregatesFilter<"StoreSettings"> | string
    whatsappNumber?: StringWithAggregatesFilter<"StoreSettings"> | string
    email?: StringWithAggregatesFilter<"StoreSettings"> | string
    address?: StringWithAggregatesFilter<"StoreSettings"> | string
    openingHours?: StringWithAggregatesFilter<"StoreSettings"> | string
    facebookUrl?: StringWithAggregatesFilter<"StoreSettings"> | string
    instagramUrl?: StringWithAggregatesFilter<"StoreSettings"> | string
    tiktokUrl?: StringWithAggregatesFilter<"StoreSettings"> | string
    deliveryFee?: FloatWithAggregatesFilter<"StoreSettings"> | number
    announcement?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroProductId?: IntNullableWithAggregatesFilter<"StoreSettings"> | number | null
    specialties?: JsonNullableWithAggregatesFilter<"StoreSettings">
    logoUrl?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    faviconUrl?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    adminPassword?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    fastfoodConfig?: JsonNullableWithAggregatesFilter<"StoreSettings">
    prideBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroDescription?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroBadge1?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroBadge2?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    heroBadge3?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideDescription?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideButtonText?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideSubtext?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    prideRibbonHeading?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    trustStats?: JsonNullableWithAggregatesFilter<"StoreSettings">
    barfiHeroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiHeroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiHeroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiHeroDescription?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiHeroImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiHeroBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiSecretBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    barfiSecretTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    sweetsHeroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    sweetsHeroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    sweetsHeroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    sweetsHeroBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    bakeryHeroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    bakeryHeroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    bakeryHeroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    bakeryHeroDescription?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    bakeryHeroBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    cakesHeroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    cakesHeroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    cakesHeroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    cakesHeroBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    fastfoodHeroBgImage?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    contactHeroBadge?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    contactHeroTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    contactHeroSubtitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    footerDescription?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    footerNavTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    footerDelicaciesTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    footerDelicacies?: JsonNullableWithAggregatesFilter<"StoreSettings">
    footerStoreTitle?: StringNullableWithAggregatesFilter<"StoreSettings"> | string | null
    categoryOrderMap?: JsonNullableWithAggregatesFilter<"StoreSettings">
    mixMithaiPrice?: FloatNullableWithAggregatesFilter<"StoreSettings"> | number | null
    updatedAt?: DateTimeWithAggregatesFilter<"StoreSettings"> | Date | string
  }

  export type PushSubscriberWhereInput = {
    AND?: PushSubscriberWhereInput | PushSubscriberWhereInput[]
    OR?: PushSubscriberWhereInput[]
    NOT?: PushSubscriberWhereInput | PushSubscriberWhereInput[]
    id?: StringFilter<"PushSubscriber"> | string
    endpoint?: StringFilter<"PushSubscriber"> | string
    subscription?: JsonFilter<"PushSubscriber">
    zone?: StringFilter<"PushSubscriber"> | string
    city?: StringNullableFilter<"PushSubscriber"> | string | null
    userAgent?: StringNullableFilter<"PushSubscriber"> | string | null
    createdAt?: DateTimeFilter<"PushSubscriber"> | Date | string
    updatedAt?: DateTimeFilter<"PushSubscriber"> | Date | string
  }

  export type PushSubscriberOrderByWithRelationInput = {
    id?: SortOrder
    endpoint?: SortOrder
    subscription?: SortOrder
    zone?: SortOrder
    city?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PushSubscriberWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    endpoint?: string
    AND?: PushSubscriberWhereInput | PushSubscriberWhereInput[]
    OR?: PushSubscriberWhereInput[]
    NOT?: PushSubscriberWhereInput | PushSubscriberWhereInput[]
    subscription?: JsonFilter<"PushSubscriber">
    zone?: StringFilter<"PushSubscriber"> | string
    city?: StringNullableFilter<"PushSubscriber"> | string | null
    userAgent?: StringNullableFilter<"PushSubscriber"> | string | null
    createdAt?: DateTimeFilter<"PushSubscriber"> | Date | string
    updatedAt?: DateTimeFilter<"PushSubscriber"> | Date | string
  }, "id" | "endpoint">

  export type PushSubscriberOrderByWithAggregationInput = {
    id?: SortOrder
    endpoint?: SortOrder
    subscription?: SortOrder
    zone?: SortOrder
    city?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PushSubscriberCountOrderByAggregateInput
    _max?: PushSubscriberMaxOrderByAggregateInput
    _min?: PushSubscriberMinOrderByAggregateInput
  }

  export type PushSubscriberScalarWhereWithAggregatesInput = {
    AND?: PushSubscriberScalarWhereWithAggregatesInput | PushSubscriberScalarWhereWithAggregatesInput[]
    OR?: PushSubscriberScalarWhereWithAggregatesInput[]
    NOT?: PushSubscriberScalarWhereWithAggregatesInput | PushSubscriberScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PushSubscriber"> | string
    endpoint?: StringWithAggregatesFilter<"PushSubscriber"> | string
    subscription?: JsonWithAggregatesFilter<"PushSubscriber">
    zone?: StringWithAggregatesFilter<"PushSubscriber"> | string
    city?: StringNullableWithAggregatesFilter<"PushSubscriber"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"PushSubscriber"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PushSubscriber"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PushSubscriber"> | Date | string
  }

  export type PushNotificationWhereInput = {
    AND?: PushNotificationWhereInput | PushNotificationWhereInput[]
    OR?: PushNotificationWhereInput[]
    NOT?: PushNotificationWhereInput | PushNotificationWhereInput[]
    id?: StringFilter<"PushNotification"> | string
    title?: StringFilter<"PushNotification"> | string
    message?: StringNullableFilter<"PushNotification"> | string | null
    type?: StringFilter<"PushNotification"> | string
    imageUrl?: StringNullableFilter<"PushNotification"> | string | null
    zone?: StringFilter<"PushNotification"> | string
    url?: StringFilter<"PushNotification"> | string
    badgeText?: StringNullableFilter<"PushNotification"> | string | null
    recipientsCount?: IntFilter<"PushNotification"> | number
    failedCount?: IntFilter<"PushNotification"> | number
    active?: BoolFilter<"PushNotification"> | boolean
    sentAt?: DateTimeFilter<"PushNotification"> | Date | string
    createdAt?: DateTimeFilter<"PushNotification"> | Date | string
  }

  export type PushNotificationOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrderInput | SortOrder
    type?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    zone?: SortOrder
    url?: SortOrder
    badgeText?: SortOrderInput | SortOrder
    recipientsCount?: SortOrder
    failedCount?: SortOrder
    active?: SortOrder
    sentAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PushNotificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PushNotificationWhereInput | PushNotificationWhereInput[]
    OR?: PushNotificationWhereInput[]
    NOT?: PushNotificationWhereInput | PushNotificationWhereInput[]
    title?: StringFilter<"PushNotification"> | string
    message?: StringNullableFilter<"PushNotification"> | string | null
    type?: StringFilter<"PushNotification"> | string
    imageUrl?: StringNullableFilter<"PushNotification"> | string | null
    zone?: StringFilter<"PushNotification"> | string
    url?: StringFilter<"PushNotification"> | string
    badgeText?: StringNullableFilter<"PushNotification"> | string | null
    recipientsCount?: IntFilter<"PushNotification"> | number
    failedCount?: IntFilter<"PushNotification"> | number
    active?: BoolFilter<"PushNotification"> | boolean
    sentAt?: DateTimeFilter<"PushNotification"> | Date | string
    createdAt?: DateTimeFilter<"PushNotification"> | Date | string
  }, "id">

  export type PushNotificationOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrderInput | SortOrder
    type?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    zone?: SortOrder
    url?: SortOrder
    badgeText?: SortOrderInput | SortOrder
    recipientsCount?: SortOrder
    failedCount?: SortOrder
    active?: SortOrder
    sentAt?: SortOrder
    createdAt?: SortOrder
    _count?: PushNotificationCountOrderByAggregateInput
    _avg?: PushNotificationAvgOrderByAggregateInput
    _max?: PushNotificationMaxOrderByAggregateInput
    _min?: PushNotificationMinOrderByAggregateInput
    _sum?: PushNotificationSumOrderByAggregateInput
  }

  export type PushNotificationScalarWhereWithAggregatesInput = {
    AND?: PushNotificationScalarWhereWithAggregatesInput | PushNotificationScalarWhereWithAggregatesInput[]
    OR?: PushNotificationScalarWhereWithAggregatesInput[]
    NOT?: PushNotificationScalarWhereWithAggregatesInput | PushNotificationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PushNotification"> | string
    title?: StringWithAggregatesFilter<"PushNotification"> | string
    message?: StringNullableWithAggregatesFilter<"PushNotification"> | string | null
    type?: StringWithAggregatesFilter<"PushNotification"> | string
    imageUrl?: StringNullableWithAggregatesFilter<"PushNotification"> | string | null
    zone?: StringWithAggregatesFilter<"PushNotification"> | string
    url?: StringWithAggregatesFilter<"PushNotification"> | string
    badgeText?: StringNullableWithAggregatesFilter<"PushNotification"> | string | null
    recipientsCount?: IntWithAggregatesFilter<"PushNotification"> | number
    failedCount?: IntWithAggregatesFilter<"PushNotification"> | number
    active?: BoolWithAggregatesFilter<"PushNotification"> | boolean
    sentAt?: DateTimeWithAggregatesFilter<"PushNotification"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"PushNotification"> | Date | string
  }

  export type PromotionalCampaignWhereInput = {
    AND?: PromotionalCampaignWhereInput | PromotionalCampaignWhereInput[]
    OR?: PromotionalCampaignWhereInput[]
    NOT?: PromotionalCampaignWhereInput | PromotionalCampaignWhereInput[]
    id?: IntFilter<"PromotionalCampaign"> | number
    title?: StringFilter<"PromotionalCampaign"> | string
    subtitle?: StringNullableFilter<"PromotionalCampaign"> | string | null
    bannerImage?: StringNullableFilter<"PromotionalCampaign"> | string | null
    template?: StringFilter<"PromotionalCampaign"> | string
    displayLocation?: StringFilter<"PromotionalCampaign"> | string
    discountType?: StringFilter<"PromotionalCampaign"> | string
    discountValue?: FloatFilter<"PromotionalCampaign"> | number
    startDate?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    endDate?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    timezone?: StringFilter<"PromotionalCampaign"> | string
    ctaText?: StringFilter<"PromotionalCampaign"> | string
    ctaDestination?: StringFilter<"PromotionalCampaign"> | string
    ctaUrl?: StringNullableFilter<"PromotionalCampaign"> | string | null
    targetZones?: JsonNullableFilter<"PromotionalCampaign">
    targetCities?: JsonNullableFilter<"PromotionalCampaign">
    priority?: IntFilter<"PromotionalCampaign"> | number
    displayDelaySeconds?: IntFilter<"PromotionalCampaign"> | number
    frequencyHours?: IntFilter<"PromotionalCampaign"> | number
    badgeText?: StringNullableFilter<"PromotionalCampaign"> | string | null
    accentColor?: StringNullableFilter<"PromotionalCampaign"> | string | null
    isActive?: BoolFilter<"PromotionalCampaign"> | boolean
    createdAt?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    products?: CampaignProductListRelationFilter
    analytics?: CampaignAnalyticsListRelationFilter
  }

  export type PromotionalCampaignOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrderInput | SortOrder
    bannerImage?: SortOrderInput | SortOrder
    template?: SortOrder
    displayLocation?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    timezone?: SortOrder
    ctaText?: SortOrder
    ctaDestination?: SortOrder
    ctaUrl?: SortOrderInput | SortOrder
    targetZones?: SortOrderInput | SortOrder
    targetCities?: SortOrderInput | SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
    badgeText?: SortOrderInput | SortOrder
    accentColor?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    products?: CampaignProductOrderByRelationAggregateInput
    analytics?: CampaignAnalyticsOrderByRelationAggregateInput
  }

  export type PromotionalCampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PromotionalCampaignWhereInput | PromotionalCampaignWhereInput[]
    OR?: PromotionalCampaignWhereInput[]
    NOT?: PromotionalCampaignWhereInput | PromotionalCampaignWhereInput[]
    title?: StringFilter<"PromotionalCampaign"> | string
    subtitle?: StringNullableFilter<"PromotionalCampaign"> | string | null
    bannerImage?: StringNullableFilter<"PromotionalCampaign"> | string | null
    template?: StringFilter<"PromotionalCampaign"> | string
    displayLocation?: StringFilter<"PromotionalCampaign"> | string
    discountType?: StringFilter<"PromotionalCampaign"> | string
    discountValue?: FloatFilter<"PromotionalCampaign"> | number
    startDate?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    endDate?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    timezone?: StringFilter<"PromotionalCampaign"> | string
    ctaText?: StringFilter<"PromotionalCampaign"> | string
    ctaDestination?: StringFilter<"PromotionalCampaign"> | string
    ctaUrl?: StringNullableFilter<"PromotionalCampaign"> | string | null
    targetZones?: JsonNullableFilter<"PromotionalCampaign">
    targetCities?: JsonNullableFilter<"PromotionalCampaign">
    priority?: IntFilter<"PromotionalCampaign"> | number
    displayDelaySeconds?: IntFilter<"PromotionalCampaign"> | number
    frequencyHours?: IntFilter<"PromotionalCampaign"> | number
    badgeText?: StringNullableFilter<"PromotionalCampaign"> | string | null
    accentColor?: StringNullableFilter<"PromotionalCampaign"> | string | null
    isActive?: BoolFilter<"PromotionalCampaign"> | boolean
    createdAt?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"PromotionalCampaign"> | Date | string
    products?: CampaignProductListRelationFilter
    analytics?: CampaignAnalyticsListRelationFilter
  }, "id">

  export type PromotionalCampaignOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrderInput | SortOrder
    bannerImage?: SortOrderInput | SortOrder
    template?: SortOrder
    displayLocation?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    timezone?: SortOrder
    ctaText?: SortOrder
    ctaDestination?: SortOrder
    ctaUrl?: SortOrderInput | SortOrder
    targetZones?: SortOrderInput | SortOrder
    targetCities?: SortOrderInput | SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
    badgeText?: SortOrderInput | SortOrder
    accentColor?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PromotionalCampaignCountOrderByAggregateInput
    _avg?: PromotionalCampaignAvgOrderByAggregateInput
    _max?: PromotionalCampaignMaxOrderByAggregateInput
    _min?: PromotionalCampaignMinOrderByAggregateInput
    _sum?: PromotionalCampaignSumOrderByAggregateInput
  }

  export type PromotionalCampaignScalarWhereWithAggregatesInput = {
    AND?: PromotionalCampaignScalarWhereWithAggregatesInput | PromotionalCampaignScalarWhereWithAggregatesInput[]
    OR?: PromotionalCampaignScalarWhereWithAggregatesInput[]
    NOT?: PromotionalCampaignScalarWhereWithAggregatesInput | PromotionalCampaignScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PromotionalCampaign"> | number
    title?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    subtitle?: StringNullableWithAggregatesFilter<"PromotionalCampaign"> | string | null
    bannerImage?: StringNullableWithAggregatesFilter<"PromotionalCampaign"> | string | null
    template?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    displayLocation?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    discountType?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    discountValue?: FloatWithAggregatesFilter<"PromotionalCampaign"> | number
    startDate?: DateTimeWithAggregatesFilter<"PromotionalCampaign"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"PromotionalCampaign"> | Date | string
    timezone?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    ctaText?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    ctaDestination?: StringWithAggregatesFilter<"PromotionalCampaign"> | string
    ctaUrl?: StringNullableWithAggregatesFilter<"PromotionalCampaign"> | string | null
    targetZones?: JsonNullableWithAggregatesFilter<"PromotionalCampaign">
    targetCities?: JsonNullableWithAggregatesFilter<"PromotionalCampaign">
    priority?: IntWithAggregatesFilter<"PromotionalCampaign"> | number
    displayDelaySeconds?: IntWithAggregatesFilter<"PromotionalCampaign"> | number
    frequencyHours?: IntWithAggregatesFilter<"PromotionalCampaign"> | number
    badgeText?: StringNullableWithAggregatesFilter<"PromotionalCampaign"> | string | null
    accentColor?: StringNullableWithAggregatesFilter<"PromotionalCampaign"> | string | null
    isActive?: BoolWithAggregatesFilter<"PromotionalCampaign"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PromotionalCampaign"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PromotionalCampaign"> | Date | string
  }

  export type CampaignProductWhereInput = {
    AND?: CampaignProductWhereInput | CampaignProductWhereInput[]
    OR?: CampaignProductWhereInput[]
    NOT?: CampaignProductWhereInput | CampaignProductWhereInput[]
    id?: IntFilter<"CampaignProduct"> | number
    campaignId?: IntFilter<"CampaignProduct"> | number
    productId?: IntFilter<"CampaignProduct"> | number
    sortOrder?: IntFilter<"CampaignProduct"> | number
    campaign?: XOR<PromotionalCampaignRelationFilter, PromotionalCampaignWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }

  export type CampaignProductOrderByWithRelationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
    campaign?: PromotionalCampaignOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type CampaignProductWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    campaignId_productId?: CampaignProductCampaignIdProductIdCompoundUniqueInput
    AND?: CampaignProductWhereInput | CampaignProductWhereInput[]
    OR?: CampaignProductWhereInput[]
    NOT?: CampaignProductWhereInput | CampaignProductWhereInput[]
    campaignId?: IntFilter<"CampaignProduct"> | number
    productId?: IntFilter<"CampaignProduct"> | number
    sortOrder?: IntFilter<"CampaignProduct"> | number
    campaign?: XOR<PromotionalCampaignRelationFilter, PromotionalCampaignWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }, "id" | "campaignId_productId">

  export type CampaignProductOrderByWithAggregationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
    _count?: CampaignProductCountOrderByAggregateInput
    _avg?: CampaignProductAvgOrderByAggregateInput
    _max?: CampaignProductMaxOrderByAggregateInput
    _min?: CampaignProductMinOrderByAggregateInput
    _sum?: CampaignProductSumOrderByAggregateInput
  }

  export type CampaignProductScalarWhereWithAggregatesInput = {
    AND?: CampaignProductScalarWhereWithAggregatesInput | CampaignProductScalarWhereWithAggregatesInput[]
    OR?: CampaignProductScalarWhereWithAggregatesInput[]
    NOT?: CampaignProductScalarWhereWithAggregatesInput | CampaignProductScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CampaignProduct"> | number
    campaignId?: IntWithAggregatesFilter<"CampaignProduct"> | number
    productId?: IntWithAggregatesFilter<"CampaignProduct"> | number
    sortOrder?: IntWithAggregatesFilter<"CampaignProduct"> | number
  }

  export type CampaignAnalyticsWhereInput = {
    AND?: CampaignAnalyticsWhereInput | CampaignAnalyticsWhereInput[]
    OR?: CampaignAnalyticsWhereInput[]
    NOT?: CampaignAnalyticsWhereInput | CampaignAnalyticsWhereInput[]
    id?: IntFilter<"CampaignAnalytics"> | number
    campaignId?: IntFilter<"CampaignAnalytics"> | number
    eventType?: StringFilter<"CampaignAnalytics"> | string
    sessionId?: StringNullableFilter<"CampaignAnalytics"> | string | null
    zoneCode?: StringNullableFilter<"CampaignAnalytics"> | string | null
    city?: StringNullableFilter<"CampaignAnalytics"> | string | null
    orderId?: IntNullableFilter<"CampaignAnalytics"> | number | null
    revenue?: FloatNullableFilter<"CampaignAnalytics"> | number | null
    createdAt?: DateTimeFilter<"CampaignAnalytics"> | Date | string
    campaign?: XOR<PromotionalCampaignRelationFilter, PromotionalCampaignWhereInput>
  }

  export type CampaignAnalyticsOrderByWithRelationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    eventType?: SortOrder
    sessionId?: SortOrderInput | SortOrder
    zoneCode?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    orderId?: SortOrderInput | SortOrder
    revenue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    campaign?: PromotionalCampaignOrderByWithRelationInput
  }

  export type CampaignAnalyticsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CampaignAnalyticsWhereInput | CampaignAnalyticsWhereInput[]
    OR?: CampaignAnalyticsWhereInput[]
    NOT?: CampaignAnalyticsWhereInput | CampaignAnalyticsWhereInput[]
    campaignId?: IntFilter<"CampaignAnalytics"> | number
    eventType?: StringFilter<"CampaignAnalytics"> | string
    sessionId?: StringNullableFilter<"CampaignAnalytics"> | string | null
    zoneCode?: StringNullableFilter<"CampaignAnalytics"> | string | null
    city?: StringNullableFilter<"CampaignAnalytics"> | string | null
    orderId?: IntNullableFilter<"CampaignAnalytics"> | number | null
    revenue?: FloatNullableFilter<"CampaignAnalytics"> | number | null
    createdAt?: DateTimeFilter<"CampaignAnalytics"> | Date | string
    campaign?: XOR<PromotionalCampaignRelationFilter, PromotionalCampaignWhereInput>
  }, "id">

  export type CampaignAnalyticsOrderByWithAggregationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    eventType?: SortOrder
    sessionId?: SortOrderInput | SortOrder
    zoneCode?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    orderId?: SortOrderInput | SortOrder
    revenue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CampaignAnalyticsCountOrderByAggregateInput
    _avg?: CampaignAnalyticsAvgOrderByAggregateInput
    _max?: CampaignAnalyticsMaxOrderByAggregateInput
    _min?: CampaignAnalyticsMinOrderByAggregateInput
    _sum?: CampaignAnalyticsSumOrderByAggregateInput
  }

  export type CampaignAnalyticsScalarWhereWithAggregatesInput = {
    AND?: CampaignAnalyticsScalarWhereWithAggregatesInput | CampaignAnalyticsScalarWhereWithAggregatesInput[]
    OR?: CampaignAnalyticsScalarWhereWithAggregatesInput[]
    NOT?: CampaignAnalyticsScalarWhereWithAggregatesInput | CampaignAnalyticsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CampaignAnalytics"> | number
    campaignId?: IntWithAggregatesFilter<"CampaignAnalytics"> | number
    eventType?: StringWithAggregatesFilter<"CampaignAnalytics"> | string
    sessionId?: StringNullableWithAggregatesFilter<"CampaignAnalytics"> | string | null
    zoneCode?: StringNullableWithAggregatesFilter<"CampaignAnalytics"> | string | null
    city?: StringNullableWithAggregatesFilter<"CampaignAnalytics"> | string | null
    orderId?: IntNullableWithAggregatesFilter<"CampaignAnalytics"> | number | null
    revenue?: FloatNullableWithAggregatesFilter<"CampaignAnalytics"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"CampaignAnalytics"> | Date | string
  }

  export type ProductCreateInput = {
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    zonePrices?: ProductZonePriceCreateNestedManyWithoutProductInput
    campaigns?: CampaignProductCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: number
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    zonePrices?: ProductZonePriceUncheckedCreateNestedManyWithoutProductInput
    campaigns?: CampaignProductUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zonePrices?: ProductZonePriceUpdateManyWithoutProductNestedInput
    campaigns?: CampaignProductUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zonePrices?: ProductZonePriceUncheckedUpdateManyWithoutProductNestedInput
    campaigns?: CampaignProductUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: number
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingZoneCreateInput = {
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    areas?: ZoneAreaCreateNestedManyWithoutZoneInput
    prices?: ProductZonePriceCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    areas?: ZoneAreaUncheckedCreateNestedManyWithoutZoneInput
    prices?: ProductZonePriceUncheckedCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    areas?: ZoneAreaUpdateManyWithoutZoneNestedInput
    prices?: ProductZonePriceUpdateManyWithoutZoneNestedInput
  }

  export type PricingZoneUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    areas?: ZoneAreaUncheckedUpdateManyWithoutZoneNestedInput
    prices?: ProductZonePriceUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type PricingZoneCreateManyInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PricingZoneUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingZoneUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneAreaCreateInput = {
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: PricingZoneCreateNestedOneWithoutAreasInput
  }

  export type ZoneAreaUncheckedCreateInput = {
    id?: number
    zoneId: number
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneAreaUpdateInput = {
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: PricingZoneUpdateOneRequiredWithoutAreasNestedInput
  }

  export type ZoneAreaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneAreaCreateManyInput = {
    id?: number
    zoneId: number
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneAreaUpdateManyMutationInput = {
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneAreaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceCreateInput = {
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutZonePricesInput
    zone: PricingZoneCreateNestedOneWithoutPricesInput
  }

  export type ProductZonePriceUncheckedCreateInput = {
    id?: number
    productId: number
    zoneId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductZonePriceUpdateInput = {
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutZonePricesNestedInput
    zone?: PricingZoneUpdateOneRequiredWithoutPricesNestedInput
  }

  export type ProductZonePriceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceCreateManyInput = {
    id?: number
    productId: number
    zoneId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductZonePriceUpdateManyMutationInput = {
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    customerName: string
    customerPhone: string
    address: string
    deliveryCity?: string | null
    zoneId?: string | null
    totalAmount: number
    deliveryFee?: number
    orderMode?: string
    status?: string
    items: JsonNullValueInput | InputJsonValue
    notes?: string | null
    createdAt?: Date | string
  }

  export type OrderUncheckedCreateInput = {
    id?: number
    customerName: string
    customerPhone: string
    address: string
    deliveryCity?: string | null
    zoneId?: string | null
    totalAmount: number
    deliveryFee?: number
    orderMode?: string
    status?: string
    items: JsonNullValueInput | InputJsonValue
    notes?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateInput = {
    customerName?: StringFieldUpdateOperationsInput | string
    customerPhone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmount?: FloatFieldUpdateOperationsInput | number
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    orderMode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    items?: JsonNullValueInput | InputJsonValue
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    customerName?: StringFieldUpdateOperationsInput | string
    customerPhone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmount?: FloatFieldUpdateOperationsInput | number
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    orderMode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    items?: JsonNullValueInput | InputJsonValue
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateManyInput = {
    id?: number
    customerName: string
    customerPhone: string
    address: string
    deliveryCity?: string | null
    zoneId?: string | null
    totalAmount: number
    deliveryFee?: number
    orderMode?: string
    status?: string
    items: JsonNullValueInput | InputJsonValue
    notes?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    customerName?: StringFieldUpdateOperationsInput | string
    customerPhone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmount?: FloatFieldUpdateOperationsInput | number
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    orderMode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    items?: JsonNullValueInput | InputJsonValue
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    customerName?: StringFieldUpdateOperationsInput | string
    customerPhone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmount?: FloatFieldUpdateOperationsInput | number
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    orderMode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    items?: JsonNullValueInput | InputJsonValue
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StoreSettingsCreateInput = {
    id?: number
    storeName?: string
    phone?: string
    secondaryPhone?: string
    whatsappNumber?: string
    email?: string
    address?: string
    openingHours?: string
    facebookUrl?: string
    instagramUrl?: string
    tiktokUrl?: string
    deliveryFee?: number
    announcement?: string | null
    heroBadge?: string | null
    heroTitle?: string | null
    heroSubtitle?: string | null
    heroProductId?: number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: string | null
    faviconUrl?: string | null
    adminPassword?: string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: string | null
    heroDescription?: string | null
    heroBadge1?: string | null
    heroBadge2?: string | null
    heroBadge3?: string | null
    prideBadge?: string | null
    prideTitle?: string | null
    prideDescription?: string | null
    prideButtonText?: string | null
    prideSubtext?: string | null
    prideRibbonHeading?: string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: string | null
    barfiHeroTitle?: string | null
    barfiHeroSubtitle?: string | null
    barfiHeroDescription?: string | null
    barfiHeroImage?: string | null
    barfiHeroBgImage?: string | null
    barfiSecretBadge?: string | null
    barfiSecretTitle?: string | null
    sweetsHeroBadge?: string | null
    sweetsHeroTitle?: string | null
    sweetsHeroSubtitle?: string | null
    sweetsHeroBgImage?: string | null
    bakeryHeroBadge?: string | null
    bakeryHeroTitle?: string | null
    bakeryHeroSubtitle?: string | null
    bakeryHeroDescription?: string | null
    bakeryHeroBgImage?: string | null
    cakesHeroBadge?: string | null
    cakesHeroTitle?: string | null
    cakesHeroSubtitle?: string | null
    cakesHeroBgImage?: string | null
    fastfoodHeroBgImage?: string | null
    contactHeroBadge?: string | null
    contactHeroTitle?: string | null
    contactHeroSubtitle?: string | null
    footerDescription?: string | null
    footerNavTitle?: string | null
    footerDelicaciesTitle?: string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: number | null
    updatedAt?: Date | string
  }

  export type StoreSettingsUncheckedCreateInput = {
    id?: number
    storeName?: string
    phone?: string
    secondaryPhone?: string
    whatsappNumber?: string
    email?: string
    address?: string
    openingHours?: string
    facebookUrl?: string
    instagramUrl?: string
    tiktokUrl?: string
    deliveryFee?: number
    announcement?: string | null
    heroBadge?: string | null
    heroTitle?: string | null
    heroSubtitle?: string | null
    heroProductId?: number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: string | null
    faviconUrl?: string | null
    adminPassword?: string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: string | null
    heroDescription?: string | null
    heroBadge1?: string | null
    heroBadge2?: string | null
    heroBadge3?: string | null
    prideBadge?: string | null
    prideTitle?: string | null
    prideDescription?: string | null
    prideButtonText?: string | null
    prideSubtext?: string | null
    prideRibbonHeading?: string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: string | null
    barfiHeroTitle?: string | null
    barfiHeroSubtitle?: string | null
    barfiHeroDescription?: string | null
    barfiHeroImage?: string | null
    barfiHeroBgImage?: string | null
    barfiSecretBadge?: string | null
    barfiSecretTitle?: string | null
    sweetsHeroBadge?: string | null
    sweetsHeroTitle?: string | null
    sweetsHeroSubtitle?: string | null
    sweetsHeroBgImage?: string | null
    bakeryHeroBadge?: string | null
    bakeryHeroTitle?: string | null
    bakeryHeroSubtitle?: string | null
    bakeryHeroDescription?: string | null
    bakeryHeroBgImage?: string | null
    cakesHeroBadge?: string | null
    cakesHeroTitle?: string | null
    cakesHeroSubtitle?: string | null
    cakesHeroBgImage?: string | null
    fastfoodHeroBgImage?: string | null
    contactHeroBadge?: string | null
    contactHeroTitle?: string | null
    contactHeroSubtitle?: string | null
    footerDescription?: string | null
    footerNavTitle?: string | null
    footerDelicaciesTitle?: string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: number | null
    updatedAt?: Date | string
  }

  export type StoreSettingsUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    storeName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    secondaryPhone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    openingHours?: StringFieldUpdateOperationsInput | string
    facebookUrl?: StringFieldUpdateOperationsInput | string
    instagramUrl?: StringFieldUpdateOperationsInput | string
    tiktokUrl?: StringFieldUpdateOperationsInput | string
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    announcement?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    heroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroProductId?: NullableIntFieldUpdateOperationsInput | number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    faviconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    adminPassword?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    heroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge1?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge2?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge3?: NullableStringFieldUpdateOperationsInput | string | null
    prideBadge?: NullableStringFieldUpdateOperationsInput | string | null
    prideTitle?: NullableStringFieldUpdateOperationsInput | string | null
    prideDescription?: NullableStringFieldUpdateOperationsInput | string | null
    prideButtonText?: NullableStringFieldUpdateOperationsInput | string | null
    prideSubtext?: NullableStringFieldUpdateOperationsInput | string | null
    prideRibbonHeading?: NullableStringFieldUpdateOperationsInput | string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDescription?: NullableStringFieldUpdateOperationsInput | string | null
    footerNavTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicaciesTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: NullableStringFieldUpdateOperationsInput | string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StoreSettingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    storeName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    secondaryPhone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    openingHours?: StringFieldUpdateOperationsInput | string
    facebookUrl?: StringFieldUpdateOperationsInput | string
    instagramUrl?: StringFieldUpdateOperationsInput | string
    tiktokUrl?: StringFieldUpdateOperationsInput | string
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    announcement?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    heroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroProductId?: NullableIntFieldUpdateOperationsInput | number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    faviconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    adminPassword?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    heroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge1?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge2?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge3?: NullableStringFieldUpdateOperationsInput | string | null
    prideBadge?: NullableStringFieldUpdateOperationsInput | string | null
    prideTitle?: NullableStringFieldUpdateOperationsInput | string | null
    prideDescription?: NullableStringFieldUpdateOperationsInput | string | null
    prideButtonText?: NullableStringFieldUpdateOperationsInput | string | null
    prideSubtext?: NullableStringFieldUpdateOperationsInput | string | null
    prideRibbonHeading?: NullableStringFieldUpdateOperationsInput | string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDescription?: NullableStringFieldUpdateOperationsInput | string | null
    footerNavTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicaciesTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: NullableStringFieldUpdateOperationsInput | string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StoreSettingsCreateManyInput = {
    id?: number
    storeName?: string
    phone?: string
    secondaryPhone?: string
    whatsappNumber?: string
    email?: string
    address?: string
    openingHours?: string
    facebookUrl?: string
    instagramUrl?: string
    tiktokUrl?: string
    deliveryFee?: number
    announcement?: string | null
    heroBadge?: string | null
    heroTitle?: string | null
    heroSubtitle?: string | null
    heroProductId?: number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: string | null
    faviconUrl?: string | null
    adminPassword?: string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: string | null
    heroDescription?: string | null
    heroBadge1?: string | null
    heroBadge2?: string | null
    heroBadge3?: string | null
    prideBadge?: string | null
    prideTitle?: string | null
    prideDescription?: string | null
    prideButtonText?: string | null
    prideSubtext?: string | null
    prideRibbonHeading?: string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: string | null
    barfiHeroTitle?: string | null
    barfiHeroSubtitle?: string | null
    barfiHeroDescription?: string | null
    barfiHeroImage?: string | null
    barfiHeroBgImage?: string | null
    barfiSecretBadge?: string | null
    barfiSecretTitle?: string | null
    sweetsHeroBadge?: string | null
    sweetsHeroTitle?: string | null
    sweetsHeroSubtitle?: string | null
    sweetsHeroBgImage?: string | null
    bakeryHeroBadge?: string | null
    bakeryHeroTitle?: string | null
    bakeryHeroSubtitle?: string | null
    bakeryHeroDescription?: string | null
    bakeryHeroBgImage?: string | null
    cakesHeroBadge?: string | null
    cakesHeroTitle?: string | null
    cakesHeroSubtitle?: string | null
    cakesHeroBgImage?: string | null
    fastfoodHeroBgImage?: string | null
    contactHeroBadge?: string | null
    contactHeroTitle?: string | null
    contactHeroSubtitle?: string | null
    footerDescription?: string | null
    footerNavTitle?: string | null
    footerDelicaciesTitle?: string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: number | null
    updatedAt?: Date | string
  }

  export type StoreSettingsUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    storeName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    secondaryPhone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    openingHours?: StringFieldUpdateOperationsInput | string
    facebookUrl?: StringFieldUpdateOperationsInput | string
    instagramUrl?: StringFieldUpdateOperationsInput | string
    tiktokUrl?: StringFieldUpdateOperationsInput | string
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    announcement?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    heroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroProductId?: NullableIntFieldUpdateOperationsInput | number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    faviconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    adminPassword?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    heroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge1?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge2?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge3?: NullableStringFieldUpdateOperationsInput | string | null
    prideBadge?: NullableStringFieldUpdateOperationsInput | string | null
    prideTitle?: NullableStringFieldUpdateOperationsInput | string | null
    prideDescription?: NullableStringFieldUpdateOperationsInput | string | null
    prideButtonText?: NullableStringFieldUpdateOperationsInput | string | null
    prideSubtext?: NullableStringFieldUpdateOperationsInput | string | null
    prideRibbonHeading?: NullableStringFieldUpdateOperationsInput | string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDescription?: NullableStringFieldUpdateOperationsInput | string | null
    footerNavTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicaciesTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: NullableStringFieldUpdateOperationsInput | string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StoreSettingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    storeName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    secondaryPhone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    openingHours?: StringFieldUpdateOperationsInput | string
    facebookUrl?: StringFieldUpdateOperationsInput | string
    instagramUrl?: StringFieldUpdateOperationsInput | string
    tiktokUrl?: StringFieldUpdateOperationsInput | string
    deliveryFee?: FloatFieldUpdateOperationsInput | number
    announcement?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    heroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    heroProductId?: NullableIntFieldUpdateOperationsInput | number | null
    specialties?: NullableJsonNullValueInput | InputJsonValue
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    faviconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    adminPassword?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodConfig?: NullableJsonNullValueInput | InputJsonValue
    prideBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    heroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge1?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge2?: NullableStringFieldUpdateOperationsInput | string | null
    heroBadge3?: NullableStringFieldUpdateOperationsInput | string | null
    prideBadge?: NullableStringFieldUpdateOperationsInput | string | null
    prideTitle?: NullableStringFieldUpdateOperationsInput | string | null
    prideDescription?: NullableStringFieldUpdateOperationsInput | string | null
    prideButtonText?: NullableStringFieldUpdateOperationsInput | string | null
    prideSubtext?: NullableStringFieldUpdateOperationsInput | string | null
    prideRibbonHeading?: NullableStringFieldUpdateOperationsInput | string | null
    trustStats?: NullableJsonNullValueInput | InputJsonValue
    barfiHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretBadge?: NullableStringFieldUpdateOperationsInput | string | null
    barfiSecretTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    sweetsHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroDescription?: NullableStringFieldUpdateOperationsInput | string | null
    bakeryHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    cakesHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    fastfoodHeroBgImage?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroBadge?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroTitle?: NullableStringFieldUpdateOperationsInput | string | null
    contactHeroSubtitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDescription?: NullableStringFieldUpdateOperationsInput | string | null
    footerNavTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicaciesTitle?: NullableStringFieldUpdateOperationsInput | string | null
    footerDelicacies?: NullableJsonNullValueInput | InputJsonValue
    footerStoreTitle?: NullableStringFieldUpdateOperationsInput | string | null
    categoryOrderMap?: NullableJsonNullValueInput | InputJsonValue
    mixMithaiPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushSubscriberCreateInput = {
    id?: string
    endpoint: string
    subscription: JsonNullValueInput | InputJsonValue
    zone?: string
    city?: string | null
    userAgent?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PushSubscriberUncheckedCreateInput = {
    id?: string
    endpoint: string
    subscription: JsonNullValueInput | InputJsonValue
    zone?: string
    city?: string | null
    userAgent?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PushSubscriberUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    subscription?: JsonNullValueInput | InputJsonValue
    zone?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushSubscriberUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    subscription?: JsonNullValueInput | InputJsonValue
    zone?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushSubscriberCreateManyInput = {
    id?: string
    endpoint: string
    subscription: JsonNullValueInput | InputJsonValue
    zone?: string
    city?: string | null
    userAgent?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PushSubscriberUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    subscription?: JsonNullValueInput | InputJsonValue
    zone?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushSubscriberUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    subscription?: JsonNullValueInput | InputJsonValue
    zone?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushNotificationCreateInput = {
    id?: string
    title: string
    message?: string | null
    type?: string
    imageUrl?: string | null
    zone?: string
    url?: string
    badgeText?: string | null
    recipientsCount?: number
    failedCount?: number
    active?: boolean
    sentAt?: Date | string
    createdAt?: Date | string
  }

  export type PushNotificationUncheckedCreateInput = {
    id?: string
    title: string
    message?: string | null
    type?: string
    imageUrl?: string | null
    zone?: string
    url?: string
    badgeText?: string | null
    recipientsCount?: number
    failedCount?: number
    active?: boolean
    sentAt?: Date | string
    createdAt?: Date | string
  }

  export type PushNotificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    zone?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    recipientsCount?: IntFieldUpdateOperationsInput | number
    failedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushNotificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    zone?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    recipientsCount?: IntFieldUpdateOperationsInput | number
    failedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushNotificationCreateManyInput = {
    id?: string
    title: string
    message?: string | null
    type?: string
    imageUrl?: string | null
    zone?: string
    url?: string
    badgeText?: string | null
    recipientsCount?: number
    failedCount?: number
    active?: boolean
    sentAt?: Date | string
    createdAt?: Date | string
  }

  export type PushNotificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    zone?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    recipientsCount?: IntFieldUpdateOperationsInput | number
    failedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PushNotificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    zone?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    recipientsCount?: IntFieldUpdateOperationsInput | number
    failedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromotionalCampaignCreateInput = {
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: CampaignProductCreateNestedManyWithoutCampaignInput
    analytics?: CampaignAnalyticsCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignUncheckedCreateInput = {
    id?: number
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: CampaignProductUncheckedCreateNestedManyWithoutCampaignInput
    analytics?: CampaignAnalyticsUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: CampaignProductUpdateManyWithoutCampaignNestedInput
    analytics?: CampaignAnalyticsUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionalCampaignUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: CampaignProductUncheckedUpdateManyWithoutCampaignNestedInput
    analytics?: CampaignAnalyticsUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionalCampaignCreateManyInput = {
    id?: number
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromotionalCampaignUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromotionalCampaignUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignProductCreateInput = {
    sortOrder?: number
    campaign: PromotionalCampaignCreateNestedOneWithoutProductsInput
    product: ProductCreateNestedOneWithoutCampaignsInput
  }

  export type CampaignProductUncheckedCreateInput = {
    id?: number
    campaignId: number
    productId: number
    sortOrder?: number
  }

  export type CampaignProductUpdateInput = {
    sortOrder?: IntFieldUpdateOperationsInput | number
    campaign?: PromotionalCampaignUpdateOneRequiredWithoutProductsNestedInput
    product?: ProductUpdateOneRequiredWithoutCampaignsNestedInput
  }

  export type CampaignProductUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignProductCreateManyInput = {
    id?: number
    campaignId: number
    productId: number
    sortOrder?: number
  }

  export type CampaignProductUpdateManyMutationInput = {
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignProductUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignAnalyticsCreateInput = {
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
    campaign: PromotionalCampaignCreateNestedOneWithoutAnalyticsInput
  }

  export type CampaignAnalyticsUncheckedCreateInput = {
    id?: number
    campaignId: number
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
  }

  export type CampaignAnalyticsUpdateInput = {
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaign?: PromotionalCampaignUpdateOneRequiredWithoutAnalyticsNestedInput
  }

  export type CampaignAnalyticsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignAnalyticsCreateManyInput = {
    id?: number
    campaignId: number
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
  }

  export type CampaignAnalyticsUpdateManyMutationInput = {
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignAnalyticsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ProductZonePriceListRelationFilter = {
    every?: ProductZonePriceWhereInput
    some?: ProductZonePriceWhereInput
    none?: ProductZonePriceWhereInput
  }

  export type CampaignProductListRelationFilter = {
    every?: CampaignProductWhereInput
    some?: CampaignProductWhereInput
    none?: CampaignProductWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProductZonePriceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CampaignProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    tagline?: SortOrder
    basePrice?: SortOrder
    unit?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    comboPrice?: SortOrder
    comboLabel?: SortOrder
    cakeSizes?: SortOrder
    packetSizes?: SortOrder
    packetPrices?: SortOrder
    isAvailable?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    id?: SortOrder
    basePrice?: SortOrder
    comboPrice?: SortOrder
    sortOrder?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    tagline?: SortOrder
    basePrice?: SortOrder
    unit?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    comboPrice?: SortOrder
    comboLabel?: SortOrder
    cakeSizes?: SortOrder
    packetSizes?: SortOrder
    isAvailable?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    tagline?: SortOrder
    basePrice?: SortOrder
    unit?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    comboPrice?: SortOrder
    comboLabel?: SortOrder
    cakeSizes?: SortOrder
    packetSizes?: SortOrder
    isAvailable?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    id?: SortOrder
    basePrice?: SortOrder
    comboPrice?: SortOrder
    sortOrder?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ZoneAreaListRelationFilter = {
    every?: ZoneAreaWhereInput
    some?: ZoneAreaWhereInput
    none?: ZoneAreaWhereInput
  }

  export type ZoneAreaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PricingZoneCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingZoneAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PricingZoneMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingZoneMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingZoneSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PricingZoneRelationFilter = {
    is?: PricingZoneWhereInput
    isNot?: PricingZoneWhereInput
  }

  export type ZoneAreaCountOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    cityName?: SortOrder
    districtName?: SortOrder
    province?: SortOrder
    geometryKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneAreaAvgOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
  }

  export type ZoneAreaMaxOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    cityName?: SortOrder
    districtName?: SortOrder
    province?: SortOrder
    geometryKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneAreaMinOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    cityName?: SortOrder
    districtName?: SortOrder
    province?: SortOrder
    geometryKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneAreaSumOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
  }

  export type ProductRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type ProductZonePriceProductIdZoneIdCompoundUniqueInput = {
    productId: number
    zoneId: number
  }

  export type ProductZonePriceCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductZonePriceAvgOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrder
  }

  export type ProductZonePriceMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductZonePriceMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductZonePriceSumOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    zoneId?: SortOrder
    sellingPrice?: SortOrder
    compareAtPrice?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    customerName?: SortOrder
    customerPhone?: SortOrder
    address?: SortOrder
    deliveryCity?: SortOrder
    zoneId?: SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
    orderMode?: SortOrder
    status?: SortOrder
    items?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    id?: SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    customerName?: SortOrder
    customerPhone?: SortOrder
    address?: SortOrder
    deliveryCity?: SortOrder
    zoneId?: SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
    orderMode?: SortOrder
    status?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    customerName?: SortOrder
    customerPhone?: SortOrder
    address?: SortOrder
    deliveryCity?: SortOrder
    zoneId?: SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
    orderMode?: SortOrder
    status?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    id?: SortOrder
    totalAmount?: SortOrder
    deliveryFee?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StoreSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    storeName?: SortOrder
    phone?: SortOrder
    secondaryPhone?: SortOrder
    whatsappNumber?: SortOrder
    email?: SortOrder
    address?: SortOrder
    openingHours?: SortOrder
    facebookUrl?: SortOrder
    instagramUrl?: SortOrder
    tiktokUrl?: SortOrder
    deliveryFee?: SortOrder
    announcement?: SortOrder
    heroBadge?: SortOrder
    heroTitle?: SortOrder
    heroSubtitle?: SortOrder
    heroProductId?: SortOrder
    specialties?: SortOrder
    logoUrl?: SortOrder
    faviconUrl?: SortOrder
    adminPassword?: SortOrder
    fastfoodConfig?: SortOrder
    prideBgImage?: SortOrder
    heroDescription?: SortOrder
    heroBadge1?: SortOrder
    heroBadge2?: SortOrder
    heroBadge3?: SortOrder
    prideBadge?: SortOrder
    prideTitle?: SortOrder
    prideDescription?: SortOrder
    prideButtonText?: SortOrder
    prideSubtext?: SortOrder
    prideRibbonHeading?: SortOrder
    trustStats?: SortOrder
    barfiHeroBadge?: SortOrder
    barfiHeroTitle?: SortOrder
    barfiHeroSubtitle?: SortOrder
    barfiHeroDescription?: SortOrder
    barfiHeroImage?: SortOrder
    barfiHeroBgImage?: SortOrder
    barfiSecretBadge?: SortOrder
    barfiSecretTitle?: SortOrder
    sweetsHeroBadge?: SortOrder
    sweetsHeroTitle?: SortOrder
    sweetsHeroSubtitle?: SortOrder
    sweetsHeroBgImage?: SortOrder
    bakeryHeroBadge?: SortOrder
    bakeryHeroTitle?: SortOrder
    bakeryHeroSubtitle?: SortOrder
    bakeryHeroDescription?: SortOrder
    bakeryHeroBgImage?: SortOrder
    cakesHeroBadge?: SortOrder
    cakesHeroTitle?: SortOrder
    cakesHeroSubtitle?: SortOrder
    cakesHeroBgImage?: SortOrder
    fastfoodHeroBgImage?: SortOrder
    contactHeroBadge?: SortOrder
    contactHeroTitle?: SortOrder
    contactHeroSubtitle?: SortOrder
    footerDescription?: SortOrder
    footerNavTitle?: SortOrder
    footerDelicaciesTitle?: SortOrder
    footerDelicacies?: SortOrder
    footerStoreTitle?: SortOrder
    categoryOrderMap?: SortOrder
    mixMithaiPrice?: SortOrder
    updatedAt?: SortOrder
  }

  export type StoreSettingsAvgOrderByAggregateInput = {
    id?: SortOrder
    deliveryFee?: SortOrder
    heroProductId?: SortOrder
    mixMithaiPrice?: SortOrder
  }

  export type StoreSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    storeName?: SortOrder
    phone?: SortOrder
    secondaryPhone?: SortOrder
    whatsappNumber?: SortOrder
    email?: SortOrder
    address?: SortOrder
    openingHours?: SortOrder
    facebookUrl?: SortOrder
    instagramUrl?: SortOrder
    tiktokUrl?: SortOrder
    deliveryFee?: SortOrder
    announcement?: SortOrder
    heroBadge?: SortOrder
    heroTitle?: SortOrder
    heroSubtitle?: SortOrder
    heroProductId?: SortOrder
    logoUrl?: SortOrder
    faviconUrl?: SortOrder
    adminPassword?: SortOrder
    prideBgImage?: SortOrder
    heroDescription?: SortOrder
    heroBadge1?: SortOrder
    heroBadge2?: SortOrder
    heroBadge3?: SortOrder
    prideBadge?: SortOrder
    prideTitle?: SortOrder
    prideDescription?: SortOrder
    prideButtonText?: SortOrder
    prideSubtext?: SortOrder
    prideRibbonHeading?: SortOrder
    barfiHeroBadge?: SortOrder
    barfiHeroTitle?: SortOrder
    barfiHeroSubtitle?: SortOrder
    barfiHeroDescription?: SortOrder
    barfiHeroImage?: SortOrder
    barfiHeroBgImage?: SortOrder
    barfiSecretBadge?: SortOrder
    barfiSecretTitle?: SortOrder
    sweetsHeroBadge?: SortOrder
    sweetsHeroTitle?: SortOrder
    sweetsHeroSubtitle?: SortOrder
    sweetsHeroBgImage?: SortOrder
    bakeryHeroBadge?: SortOrder
    bakeryHeroTitle?: SortOrder
    bakeryHeroSubtitle?: SortOrder
    bakeryHeroDescription?: SortOrder
    bakeryHeroBgImage?: SortOrder
    cakesHeroBadge?: SortOrder
    cakesHeroTitle?: SortOrder
    cakesHeroSubtitle?: SortOrder
    cakesHeroBgImage?: SortOrder
    fastfoodHeroBgImage?: SortOrder
    contactHeroBadge?: SortOrder
    contactHeroTitle?: SortOrder
    contactHeroSubtitle?: SortOrder
    footerDescription?: SortOrder
    footerNavTitle?: SortOrder
    footerDelicaciesTitle?: SortOrder
    footerStoreTitle?: SortOrder
    mixMithaiPrice?: SortOrder
    updatedAt?: SortOrder
  }

  export type StoreSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    storeName?: SortOrder
    phone?: SortOrder
    secondaryPhone?: SortOrder
    whatsappNumber?: SortOrder
    email?: SortOrder
    address?: SortOrder
    openingHours?: SortOrder
    facebookUrl?: SortOrder
    instagramUrl?: SortOrder
    tiktokUrl?: SortOrder
    deliveryFee?: SortOrder
    announcement?: SortOrder
    heroBadge?: SortOrder
    heroTitle?: SortOrder
    heroSubtitle?: SortOrder
    heroProductId?: SortOrder
    logoUrl?: SortOrder
    faviconUrl?: SortOrder
    adminPassword?: SortOrder
    prideBgImage?: SortOrder
    heroDescription?: SortOrder
    heroBadge1?: SortOrder
    heroBadge2?: SortOrder
    heroBadge3?: SortOrder
    prideBadge?: SortOrder
    prideTitle?: SortOrder
    prideDescription?: SortOrder
    prideButtonText?: SortOrder
    prideSubtext?: SortOrder
    prideRibbonHeading?: SortOrder
    barfiHeroBadge?: SortOrder
    barfiHeroTitle?: SortOrder
    barfiHeroSubtitle?: SortOrder
    barfiHeroDescription?: SortOrder
    barfiHeroImage?: SortOrder
    barfiHeroBgImage?: SortOrder
    barfiSecretBadge?: SortOrder
    barfiSecretTitle?: SortOrder
    sweetsHeroBadge?: SortOrder
    sweetsHeroTitle?: SortOrder
    sweetsHeroSubtitle?: SortOrder
    sweetsHeroBgImage?: SortOrder
    bakeryHeroBadge?: SortOrder
    bakeryHeroTitle?: SortOrder
    bakeryHeroSubtitle?: SortOrder
    bakeryHeroDescription?: SortOrder
    bakeryHeroBgImage?: SortOrder
    cakesHeroBadge?: SortOrder
    cakesHeroTitle?: SortOrder
    cakesHeroSubtitle?: SortOrder
    cakesHeroBgImage?: SortOrder
    fastfoodHeroBgImage?: SortOrder
    contactHeroBadge?: SortOrder
    contactHeroTitle?: SortOrder
    contactHeroSubtitle?: SortOrder
    footerDescription?: SortOrder
    footerNavTitle?: SortOrder
    footerDelicaciesTitle?: SortOrder
    footerStoreTitle?: SortOrder
    mixMithaiPrice?: SortOrder
    updatedAt?: SortOrder
  }

  export type StoreSettingsSumOrderByAggregateInput = {
    id?: SortOrder
    deliveryFee?: SortOrder
    heroProductId?: SortOrder
    mixMithaiPrice?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type PushSubscriberCountOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    subscription?: SortOrder
    zone?: SortOrder
    city?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PushSubscriberMaxOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    zone?: SortOrder
    city?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PushSubscriberMinOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    zone?: SortOrder
    city?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PushNotificationCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    imageUrl?: SortOrder
    zone?: SortOrder
    url?: SortOrder
    badgeText?: SortOrder
    recipientsCount?: SortOrder
    failedCount?: SortOrder
    active?: SortOrder
    sentAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PushNotificationAvgOrderByAggregateInput = {
    recipientsCount?: SortOrder
    failedCount?: SortOrder
  }

  export type PushNotificationMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    imageUrl?: SortOrder
    zone?: SortOrder
    url?: SortOrder
    badgeText?: SortOrder
    recipientsCount?: SortOrder
    failedCount?: SortOrder
    active?: SortOrder
    sentAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PushNotificationMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    imageUrl?: SortOrder
    zone?: SortOrder
    url?: SortOrder
    badgeText?: SortOrder
    recipientsCount?: SortOrder
    failedCount?: SortOrder
    active?: SortOrder
    sentAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PushNotificationSumOrderByAggregateInput = {
    recipientsCount?: SortOrder
    failedCount?: SortOrder
  }

  export type CampaignAnalyticsListRelationFilter = {
    every?: CampaignAnalyticsWhereInput
    some?: CampaignAnalyticsWhereInput
    none?: CampaignAnalyticsWhereInput
  }

  export type CampaignAnalyticsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PromotionalCampaignCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    bannerImage?: SortOrder
    template?: SortOrder
    displayLocation?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    timezone?: SortOrder
    ctaText?: SortOrder
    ctaDestination?: SortOrder
    ctaUrl?: SortOrder
    targetZones?: SortOrder
    targetCities?: SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
    badgeText?: SortOrder
    accentColor?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromotionalCampaignAvgOrderByAggregateInput = {
    id?: SortOrder
    discountValue?: SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
  }

  export type PromotionalCampaignMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    bannerImage?: SortOrder
    template?: SortOrder
    displayLocation?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    timezone?: SortOrder
    ctaText?: SortOrder
    ctaDestination?: SortOrder
    ctaUrl?: SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
    badgeText?: SortOrder
    accentColor?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromotionalCampaignMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    bannerImage?: SortOrder
    template?: SortOrder
    displayLocation?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    timezone?: SortOrder
    ctaText?: SortOrder
    ctaDestination?: SortOrder
    ctaUrl?: SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
    badgeText?: SortOrder
    accentColor?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromotionalCampaignSumOrderByAggregateInput = {
    id?: SortOrder
    discountValue?: SortOrder
    priority?: SortOrder
    displayDelaySeconds?: SortOrder
    frequencyHours?: SortOrder
  }

  export type PromotionalCampaignRelationFilter = {
    is?: PromotionalCampaignWhereInput
    isNot?: PromotionalCampaignWhereInput
  }

  export type CampaignProductCampaignIdProductIdCompoundUniqueInput = {
    campaignId: number
    productId: number
  }

  export type CampaignProductCountOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
  }

  export type CampaignProductAvgOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
  }

  export type CampaignProductMaxOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
  }

  export type CampaignProductMinOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
  }

  export type CampaignProductSumOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    productId?: SortOrder
    sortOrder?: SortOrder
  }

  export type CampaignAnalyticsCountOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    eventType?: SortOrder
    sessionId?: SortOrder
    zoneCode?: SortOrder
    city?: SortOrder
    orderId?: SortOrder
    revenue?: SortOrder
    createdAt?: SortOrder
  }

  export type CampaignAnalyticsAvgOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    orderId?: SortOrder
    revenue?: SortOrder
  }

  export type CampaignAnalyticsMaxOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    eventType?: SortOrder
    sessionId?: SortOrder
    zoneCode?: SortOrder
    city?: SortOrder
    orderId?: SortOrder
    revenue?: SortOrder
    createdAt?: SortOrder
  }

  export type CampaignAnalyticsMinOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    eventType?: SortOrder
    sessionId?: SortOrder
    zoneCode?: SortOrder
    city?: SortOrder
    orderId?: SortOrder
    revenue?: SortOrder
    createdAt?: SortOrder
  }

  export type CampaignAnalyticsSumOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    orderId?: SortOrder
    revenue?: SortOrder
  }

  export type ProductZonePriceCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput> | ProductZonePriceCreateWithoutProductInput[] | ProductZonePriceUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutProductInput | ProductZonePriceCreateOrConnectWithoutProductInput[]
    createMany?: ProductZonePriceCreateManyProductInputEnvelope
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
  }

  export type CampaignProductCreateNestedManyWithoutProductInput = {
    create?: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput> | CampaignProductCreateWithoutProductInput[] | CampaignProductUncheckedCreateWithoutProductInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutProductInput | CampaignProductCreateOrConnectWithoutProductInput[]
    createMany?: CampaignProductCreateManyProductInputEnvelope
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
  }

  export type ProductZonePriceUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput> | ProductZonePriceCreateWithoutProductInput[] | ProductZonePriceUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutProductInput | ProductZonePriceCreateOrConnectWithoutProductInput[]
    createMany?: ProductZonePriceCreateManyProductInputEnvelope
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
  }

  export type CampaignProductUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput> | CampaignProductCreateWithoutProductInput[] | CampaignProductUncheckedCreateWithoutProductInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutProductInput | CampaignProductCreateOrConnectWithoutProductInput[]
    createMany?: CampaignProductCreateManyProductInputEnvelope
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ProductZonePriceUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput> | ProductZonePriceCreateWithoutProductInput[] | ProductZonePriceUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutProductInput | ProductZonePriceCreateOrConnectWithoutProductInput[]
    upsert?: ProductZonePriceUpsertWithWhereUniqueWithoutProductInput | ProductZonePriceUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductZonePriceCreateManyProductInputEnvelope
    set?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    disconnect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    delete?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    update?: ProductZonePriceUpdateWithWhereUniqueWithoutProductInput | ProductZonePriceUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductZonePriceUpdateManyWithWhereWithoutProductInput | ProductZonePriceUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
  }

  export type CampaignProductUpdateManyWithoutProductNestedInput = {
    create?: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput> | CampaignProductCreateWithoutProductInput[] | CampaignProductUncheckedCreateWithoutProductInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutProductInput | CampaignProductCreateOrConnectWithoutProductInput[]
    upsert?: CampaignProductUpsertWithWhereUniqueWithoutProductInput | CampaignProductUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: CampaignProductCreateManyProductInputEnvelope
    set?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    disconnect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    delete?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    update?: CampaignProductUpdateWithWhereUniqueWithoutProductInput | CampaignProductUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: CampaignProductUpdateManyWithWhereWithoutProductInput | CampaignProductUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
  }

  export type ProductZonePriceUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput> | ProductZonePriceCreateWithoutProductInput[] | ProductZonePriceUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutProductInput | ProductZonePriceCreateOrConnectWithoutProductInput[]
    upsert?: ProductZonePriceUpsertWithWhereUniqueWithoutProductInput | ProductZonePriceUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductZonePriceCreateManyProductInputEnvelope
    set?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    disconnect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    delete?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    update?: ProductZonePriceUpdateWithWhereUniqueWithoutProductInput | ProductZonePriceUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductZonePriceUpdateManyWithWhereWithoutProductInput | ProductZonePriceUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
  }

  export type CampaignProductUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput> | CampaignProductCreateWithoutProductInput[] | CampaignProductUncheckedCreateWithoutProductInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutProductInput | CampaignProductCreateOrConnectWithoutProductInput[]
    upsert?: CampaignProductUpsertWithWhereUniqueWithoutProductInput | CampaignProductUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: CampaignProductCreateManyProductInputEnvelope
    set?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    disconnect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    delete?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    update?: CampaignProductUpdateWithWhereUniqueWithoutProductInput | CampaignProductUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: CampaignProductUpdateManyWithWhereWithoutProductInput | CampaignProductUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
  }

  export type ZoneAreaCreateNestedManyWithoutZoneInput = {
    create?: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput> | ZoneAreaCreateWithoutZoneInput[] | ZoneAreaUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ZoneAreaCreateOrConnectWithoutZoneInput | ZoneAreaCreateOrConnectWithoutZoneInput[]
    createMany?: ZoneAreaCreateManyZoneInputEnvelope
    connect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
  }

  export type ProductZonePriceCreateNestedManyWithoutZoneInput = {
    create?: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput> | ProductZonePriceCreateWithoutZoneInput[] | ProductZonePriceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutZoneInput | ProductZonePriceCreateOrConnectWithoutZoneInput[]
    createMany?: ProductZonePriceCreateManyZoneInputEnvelope
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
  }

  export type ZoneAreaUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput> | ZoneAreaCreateWithoutZoneInput[] | ZoneAreaUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ZoneAreaCreateOrConnectWithoutZoneInput | ZoneAreaCreateOrConnectWithoutZoneInput[]
    createMany?: ZoneAreaCreateManyZoneInputEnvelope
    connect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
  }

  export type ProductZonePriceUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput> | ProductZonePriceCreateWithoutZoneInput[] | ProductZonePriceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutZoneInput | ProductZonePriceCreateOrConnectWithoutZoneInput[]
    createMany?: ProductZonePriceCreateManyZoneInputEnvelope
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
  }

  export type ZoneAreaUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput> | ZoneAreaCreateWithoutZoneInput[] | ZoneAreaUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ZoneAreaCreateOrConnectWithoutZoneInput | ZoneAreaCreateOrConnectWithoutZoneInput[]
    upsert?: ZoneAreaUpsertWithWhereUniqueWithoutZoneInput | ZoneAreaUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ZoneAreaCreateManyZoneInputEnvelope
    set?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    disconnect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    delete?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    connect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    update?: ZoneAreaUpdateWithWhereUniqueWithoutZoneInput | ZoneAreaUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ZoneAreaUpdateManyWithWhereWithoutZoneInput | ZoneAreaUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ZoneAreaScalarWhereInput | ZoneAreaScalarWhereInput[]
  }

  export type ProductZonePriceUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput> | ProductZonePriceCreateWithoutZoneInput[] | ProductZonePriceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutZoneInput | ProductZonePriceCreateOrConnectWithoutZoneInput[]
    upsert?: ProductZonePriceUpsertWithWhereUniqueWithoutZoneInput | ProductZonePriceUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ProductZonePriceCreateManyZoneInputEnvelope
    set?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    disconnect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    delete?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    update?: ProductZonePriceUpdateWithWhereUniqueWithoutZoneInput | ProductZonePriceUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ProductZonePriceUpdateManyWithWhereWithoutZoneInput | ProductZonePriceUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
  }

  export type ZoneAreaUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput> | ZoneAreaCreateWithoutZoneInput[] | ZoneAreaUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ZoneAreaCreateOrConnectWithoutZoneInput | ZoneAreaCreateOrConnectWithoutZoneInput[]
    upsert?: ZoneAreaUpsertWithWhereUniqueWithoutZoneInput | ZoneAreaUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ZoneAreaCreateManyZoneInputEnvelope
    set?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    disconnect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    delete?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    connect?: ZoneAreaWhereUniqueInput | ZoneAreaWhereUniqueInput[]
    update?: ZoneAreaUpdateWithWhereUniqueWithoutZoneInput | ZoneAreaUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ZoneAreaUpdateManyWithWhereWithoutZoneInput | ZoneAreaUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ZoneAreaScalarWhereInput | ZoneAreaScalarWhereInput[]
  }

  export type ProductZonePriceUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput> | ProductZonePriceCreateWithoutZoneInput[] | ProductZonePriceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ProductZonePriceCreateOrConnectWithoutZoneInput | ProductZonePriceCreateOrConnectWithoutZoneInput[]
    upsert?: ProductZonePriceUpsertWithWhereUniqueWithoutZoneInput | ProductZonePriceUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ProductZonePriceCreateManyZoneInputEnvelope
    set?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    disconnect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    delete?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    connect?: ProductZonePriceWhereUniqueInput | ProductZonePriceWhereUniqueInput[]
    update?: ProductZonePriceUpdateWithWhereUniqueWithoutZoneInput | ProductZonePriceUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ProductZonePriceUpdateManyWithWhereWithoutZoneInput | ProductZonePriceUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
  }

  export type PricingZoneCreateNestedOneWithoutAreasInput = {
    create?: XOR<PricingZoneCreateWithoutAreasInput, PricingZoneUncheckedCreateWithoutAreasInput>
    connectOrCreate?: PricingZoneCreateOrConnectWithoutAreasInput
    connect?: PricingZoneWhereUniqueInput
  }

  export type PricingZoneUpdateOneRequiredWithoutAreasNestedInput = {
    create?: XOR<PricingZoneCreateWithoutAreasInput, PricingZoneUncheckedCreateWithoutAreasInput>
    connectOrCreate?: PricingZoneCreateOrConnectWithoutAreasInput
    upsert?: PricingZoneUpsertWithoutAreasInput
    connect?: PricingZoneWhereUniqueInput
    update?: XOR<XOR<PricingZoneUpdateToOneWithWhereWithoutAreasInput, PricingZoneUpdateWithoutAreasInput>, PricingZoneUncheckedUpdateWithoutAreasInput>
  }

  export type ProductCreateNestedOneWithoutZonePricesInput = {
    create?: XOR<ProductCreateWithoutZonePricesInput, ProductUncheckedCreateWithoutZonePricesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutZonePricesInput
    connect?: ProductWhereUniqueInput
  }

  export type PricingZoneCreateNestedOneWithoutPricesInput = {
    create?: XOR<PricingZoneCreateWithoutPricesInput, PricingZoneUncheckedCreateWithoutPricesInput>
    connectOrCreate?: PricingZoneCreateOrConnectWithoutPricesInput
    connect?: PricingZoneWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutZonePricesNestedInput = {
    create?: XOR<ProductCreateWithoutZonePricesInput, ProductUncheckedCreateWithoutZonePricesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutZonePricesInput
    upsert?: ProductUpsertWithoutZonePricesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutZonePricesInput, ProductUpdateWithoutZonePricesInput>, ProductUncheckedUpdateWithoutZonePricesInput>
  }

  export type PricingZoneUpdateOneRequiredWithoutPricesNestedInput = {
    create?: XOR<PricingZoneCreateWithoutPricesInput, PricingZoneUncheckedCreateWithoutPricesInput>
    connectOrCreate?: PricingZoneCreateOrConnectWithoutPricesInput
    upsert?: PricingZoneUpsertWithoutPricesInput
    connect?: PricingZoneWhereUniqueInput
    update?: XOR<XOR<PricingZoneUpdateToOneWithWhereWithoutPricesInput, PricingZoneUpdateWithoutPricesInput>, PricingZoneUncheckedUpdateWithoutPricesInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CampaignProductCreateNestedManyWithoutCampaignInput = {
    create?: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput> | CampaignProductCreateWithoutCampaignInput[] | CampaignProductUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutCampaignInput | CampaignProductCreateOrConnectWithoutCampaignInput[]
    createMany?: CampaignProductCreateManyCampaignInputEnvelope
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
  }

  export type CampaignAnalyticsCreateNestedManyWithoutCampaignInput = {
    create?: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput> | CampaignAnalyticsCreateWithoutCampaignInput[] | CampaignAnalyticsUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignAnalyticsCreateOrConnectWithoutCampaignInput | CampaignAnalyticsCreateOrConnectWithoutCampaignInput[]
    createMany?: CampaignAnalyticsCreateManyCampaignInputEnvelope
    connect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
  }

  export type CampaignProductUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput> | CampaignProductCreateWithoutCampaignInput[] | CampaignProductUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutCampaignInput | CampaignProductCreateOrConnectWithoutCampaignInput[]
    createMany?: CampaignProductCreateManyCampaignInputEnvelope
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
  }

  export type CampaignAnalyticsUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput> | CampaignAnalyticsCreateWithoutCampaignInput[] | CampaignAnalyticsUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignAnalyticsCreateOrConnectWithoutCampaignInput | CampaignAnalyticsCreateOrConnectWithoutCampaignInput[]
    createMany?: CampaignAnalyticsCreateManyCampaignInputEnvelope
    connect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
  }

  export type CampaignProductUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput> | CampaignProductCreateWithoutCampaignInput[] | CampaignProductUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutCampaignInput | CampaignProductCreateOrConnectWithoutCampaignInput[]
    upsert?: CampaignProductUpsertWithWhereUniqueWithoutCampaignInput | CampaignProductUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: CampaignProductCreateManyCampaignInputEnvelope
    set?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    disconnect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    delete?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    update?: CampaignProductUpdateWithWhereUniqueWithoutCampaignInput | CampaignProductUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: CampaignProductUpdateManyWithWhereWithoutCampaignInput | CampaignProductUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
  }

  export type CampaignAnalyticsUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput> | CampaignAnalyticsCreateWithoutCampaignInput[] | CampaignAnalyticsUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignAnalyticsCreateOrConnectWithoutCampaignInput | CampaignAnalyticsCreateOrConnectWithoutCampaignInput[]
    upsert?: CampaignAnalyticsUpsertWithWhereUniqueWithoutCampaignInput | CampaignAnalyticsUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: CampaignAnalyticsCreateManyCampaignInputEnvelope
    set?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    disconnect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    delete?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    connect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    update?: CampaignAnalyticsUpdateWithWhereUniqueWithoutCampaignInput | CampaignAnalyticsUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: CampaignAnalyticsUpdateManyWithWhereWithoutCampaignInput | CampaignAnalyticsUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: CampaignAnalyticsScalarWhereInput | CampaignAnalyticsScalarWhereInput[]
  }

  export type CampaignProductUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput> | CampaignProductCreateWithoutCampaignInput[] | CampaignProductUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignProductCreateOrConnectWithoutCampaignInput | CampaignProductCreateOrConnectWithoutCampaignInput[]
    upsert?: CampaignProductUpsertWithWhereUniqueWithoutCampaignInput | CampaignProductUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: CampaignProductCreateManyCampaignInputEnvelope
    set?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    disconnect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    delete?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    connect?: CampaignProductWhereUniqueInput | CampaignProductWhereUniqueInput[]
    update?: CampaignProductUpdateWithWhereUniqueWithoutCampaignInput | CampaignProductUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: CampaignProductUpdateManyWithWhereWithoutCampaignInput | CampaignProductUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
  }

  export type CampaignAnalyticsUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput> | CampaignAnalyticsCreateWithoutCampaignInput[] | CampaignAnalyticsUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: CampaignAnalyticsCreateOrConnectWithoutCampaignInput | CampaignAnalyticsCreateOrConnectWithoutCampaignInput[]
    upsert?: CampaignAnalyticsUpsertWithWhereUniqueWithoutCampaignInput | CampaignAnalyticsUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: CampaignAnalyticsCreateManyCampaignInputEnvelope
    set?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    disconnect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    delete?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    connect?: CampaignAnalyticsWhereUniqueInput | CampaignAnalyticsWhereUniqueInput[]
    update?: CampaignAnalyticsUpdateWithWhereUniqueWithoutCampaignInput | CampaignAnalyticsUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: CampaignAnalyticsUpdateManyWithWhereWithoutCampaignInput | CampaignAnalyticsUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: CampaignAnalyticsScalarWhereInput | CampaignAnalyticsScalarWhereInput[]
  }

  export type PromotionalCampaignCreateNestedOneWithoutProductsInput = {
    create?: XOR<PromotionalCampaignCreateWithoutProductsInput, PromotionalCampaignUncheckedCreateWithoutProductsInput>
    connectOrCreate?: PromotionalCampaignCreateOrConnectWithoutProductsInput
    connect?: PromotionalCampaignWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutCampaignsInput = {
    create?: XOR<ProductCreateWithoutCampaignsInput, ProductUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutCampaignsInput
    connect?: ProductWhereUniqueInput
  }

  export type PromotionalCampaignUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<PromotionalCampaignCreateWithoutProductsInput, PromotionalCampaignUncheckedCreateWithoutProductsInput>
    connectOrCreate?: PromotionalCampaignCreateOrConnectWithoutProductsInput
    upsert?: PromotionalCampaignUpsertWithoutProductsInput
    connect?: PromotionalCampaignWhereUniqueInput
    update?: XOR<XOR<PromotionalCampaignUpdateToOneWithWhereWithoutProductsInput, PromotionalCampaignUpdateWithoutProductsInput>, PromotionalCampaignUncheckedUpdateWithoutProductsInput>
  }

  export type ProductUpdateOneRequiredWithoutCampaignsNestedInput = {
    create?: XOR<ProductCreateWithoutCampaignsInput, ProductUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutCampaignsInput
    upsert?: ProductUpsertWithoutCampaignsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutCampaignsInput, ProductUpdateWithoutCampaignsInput>, ProductUncheckedUpdateWithoutCampaignsInput>
  }

  export type PromotionalCampaignCreateNestedOneWithoutAnalyticsInput = {
    create?: XOR<PromotionalCampaignCreateWithoutAnalyticsInput, PromotionalCampaignUncheckedCreateWithoutAnalyticsInput>
    connectOrCreate?: PromotionalCampaignCreateOrConnectWithoutAnalyticsInput
    connect?: PromotionalCampaignWhereUniqueInput
  }

  export type PromotionalCampaignUpdateOneRequiredWithoutAnalyticsNestedInput = {
    create?: XOR<PromotionalCampaignCreateWithoutAnalyticsInput, PromotionalCampaignUncheckedCreateWithoutAnalyticsInput>
    connectOrCreate?: PromotionalCampaignCreateOrConnectWithoutAnalyticsInput
    upsert?: PromotionalCampaignUpsertWithoutAnalyticsInput
    connect?: PromotionalCampaignWhereUniqueInput
    update?: XOR<XOR<PromotionalCampaignUpdateToOneWithWhereWithoutAnalyticsInput, PromotionalCampaignUpdateWithoutAnalyticsInput>, PromotionalCampaignUncheckedUpdateWithoutAnalyticsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ProductZonePriceCreateWithoutProductInput = {
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: PricingZoneCreateNestedOneWithoutPricesInput
  }

  export type ProductZonePriceUncheckedCreateWithoutProductInput = {
    id?: number
    zoneId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductZonePriceCreateOrConnectWithoutProductInput = {
    where: ProductZonePriceWhereUniqueInput
    create: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput>
  }

  export type ProductZonePriceCreateManyProductInputEnvelope = {
    data: ProductZonePriceCreateManyProductInput | ProductZonePriceCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type CampaignProductCreateWithoutProductInput = {
    sortOrder?: number
    campaign: PromotionalCampaignCreateNestedOneWithoutProductsInput
  }

  export type CampaignProductUncheckedCreateWithoutProductInput = {
    id?: number
    campaignId: number
    sortOrder?: number
  }

  export type CampaignProductCreateOrConnectWithoutProductInput = {
    where: CampaignProductWhereUniqueInput
    create: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput>
  }

  export type CampaignProductCreateManyProductInputEnvelope = {
    data: CampaignProductCreateManyProductInput | CampaignProductCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductZonePriceUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductZonePriceWhereUniqueInput
    update: XOR<ProductZonePriceUpdateWithoutProductInput, ProductZonePriceUncheckedUpdateWithoutProductInput>
    create: XOR<ProductZonePriceCreateWithoutProductInput, ProductZonePriceUncheckedCreateWithoutProductInput>
  }

  export type ProductZonePriceUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductZonePriceWhereUniqueInput
    data: XOR<ProductZonePriceUpdateWithoutProductInput, ProductZonePriceUncheckedUpdateWithoutProductInput>
  }

  export type ProductZonePriceUpdateManyWithWhereWithoutProductInput = {
    where: ProductZonePriceScalarWhereInput
    data: XOR<ProductZonePriceUpdateManyMutationInput, ProductZonePriceUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductZonePriceScalarWhereInput = {
    AND?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
    OR?: ProductZonePriceScalarWhereInput[]
    NOT?: ProductZonePriceScalarWhereInput | ProductZonePriceScalarWhereInput[]
    id?: IntFilter<"ProductZonePrice"> | number
    productId?: IntFilter<"ProductZonePrice"> | number
    zoneId?: IntFilter<"ProductZonePrice"> | number
    sellingPrice?: FloatFilter<"ProductZonePrice"> | number
    compareAtPrice?: FloatNullableFilter<"ProductZonePrice"> | number | null
    isActive?: BoolFilter<"ProductZonePrice"> | boolean
    createdAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
    updatedAt?: DateTimeFilter<"ProductZonePrice"> | Date | string
  }

  export type CampaignProductUpsertWithWhereUniqueWithoutProductInput = {
    where: CampaignProductWhereUniqueInput
    update: XOR<CampaignProductUpdateWithoutProductInput, CampaignProductUncheckedUpdateWithoutProductInput>
    create: XOR<CampaignProductCreateWithoutProductInput, CampaignProductUncheckedCreateWithoutProductInput>
  }

  export type CampaignProductUpdateWithWhereUniqueWithoutProductInput = {
    where: CampaignProductWhereUniqueInput
    data: XOR<CampaignProductUpdateWithoutProductInput, CampaignProductUncheckedUpdateWithoutProductInput>
  }

  export type CampaignProductUpdateManyWithWhereWithoutProductInput = {
    where: CampaignProductScalarWhereInput
    data: XOR<CampaignProductUpdateManyMutationInput, CampaignProductUncheckedUpdateManyWithoutProductInput>
  }

  export type CampaignProductScalarWhereInput = {
    AND?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
    OR?: CampaignProductScalarWhereInput[]
    NOT?: CampaignProductScalarWhereInput | CampaignProductScalarWhereInput[]
    id?: IntFilter<"CampaignProduct"> | number
    campaignId?: IntFilter<"CampaignProduct"> | number
    productId?: IntFilter<"CampaignProduct"> | number
    sortOrder?: IntFilter<"CampaignProduct"> | number
  }

  export type ZoneAreaCreateWithoutZoneInput = {
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneAreaUncheckedCreateWithoutZoneInput = {
    id?: number
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneAreaCreateOrConnectWithoutZoneInput = {
    where: ZoneAreaWhereUniqueInput
    create: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput>
  }

  export type ZoneAreaCreateManyZoneInputEnvelope = {
    data: ZoneAreaCreateManyZoneInput | ZoneAreaCreateManyZoneInput[]
    skipDuplicates?: boolean
  }

  export type ProductZonePriceCreateWithoutZoneInput = {
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutZonePricesInput
  }

  export type ProductZonePriceUncheckedCreateWithoutZoneInput = {
    id?: number
    productId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductZonePriceCreateOrConnectWithoutZoneInput = {
    where: ProductZonePriceWhereUniqueInput
    create: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput>
  }

  export type ProductZonePriceCreateManyZoneInputEnvelope = {
    data: ProductZonePriceCreateManyZoneInput | ProductZonePriceCreateManyZoneInput[]
    skipDuplicates?: boolean
  }

  export type ZoneAreaUpsertWithWhereUniqueWithoutZoneInput = {
    where: ZoneAreaWhereUniqueInput
    update: XOR<ZoneAreaUpdateWithoutZoneInput, ZoneAreaUncheckedUpdateWithoutZoneInput>
    create: XOR<ZoneAreaCreateWithoutZoneInput, ZoneAreaUncheckedCreateWithoutZoneInput>
  }

  export type ZoneAreaUpdateWithWhereUniqueWithoutZoneInput = {
    where: ZoneAreaWhereUniqueInput
    data: XOR<ZoneAreaUpdateWithoutZoneInput, ZoneAreaUncheckedUpdateWithoutZoneInput>
  }

  export type ZoneAreaUpdateManyWithWhereWithoutZoneInput = {
    where: ZoneAreaScalarWhereInput
    data: XOR<ZoneAreaUpdateManyMutationInput, ZoneAreaUncheckedUpdateManyWithoutZoneInput>
  }

  export type ZoneAreaScalarWhereInput = {
    AND?: ZoneAreaScalarWhereInput | ZoneAreaScalarWhereInput[]
    OR?: ZoneAreaScalarWhereInput[]
    NOT?: ZoneAreaScalarWhereInput | ZoneAreaScalarWhereInput[]
    id?: IntFilter<"ZoneArea"> | number
    zoneId?: IntFilter<"ZoneArea"> | number
    cityName?: StringFilter<"ZoneArea"> | string
    districtName?: StringNullableFilter<"ZoneArea"> | string | null
    province?: StringFilter<"ZoneArea"> | string
    geometryKey?: StringNullableFilter<"ZoneArea"> | string | null
    isActive?: BoolFilter<"ZoneArea"> | boolean
    createdAt?: DateTimeFilter<"ZoneArea"> | Date | string
    updatedAt?: DateTimeFilter<"ZoneArea"> | Date | string
  }

  export type ProductZonePriceUpsertWithWhereUniqueWithoutZoneInput = {
    where: ProductZonePriceWhereUniqueInput
    update: XOR<ProductZonePriceUpdateWithoutZoneInput, ProductZonePriceUncheckedUpdateWithoutZoneInput>
    create: XOR<ProductZonePriceCreateWithoutZoneInput, ProductZonePriceUncheckedCreateWithoutZoneInput>
  }

  export type ProductZonePriceUpdateWithWhereUniqueWithoutZoneInput = {
    where: ProductZonePriceWhereUniqueInput
    data: XOR<ProductZonePriceUpdateWithoutZoneInput, ProductZonePriceUncheckedUpdateWithoutZoneInput>
  }

  export type ProductZonePriceUpdateManyWithWhereWithoutZoneInput = {
    where: ProductZonePriceScalarWhereInput
    data: XOR<ProductZonePriceUpdateManyMutationInput, ProductZonePriceUncheckedUpdateManyWithoutZoneInput>
  }

  export type PricingZoneCreateWithoutAreasInput = {
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    prices?: ProductZonePriceCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneUncheckedCreateWithoutAreasInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    prices?: ProductZonePriceUncheckedCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneCreateOrConnectWithoutAreasInput = {
    where: PricingZoneWhereUniqueInput
    create: XOR<PricingZoneCreateWithoutAreasInput, PricingZoneUncheckedCreateWithoutAreasInput>
  }

  export type PricingZoneUpsertWithoutAreasInput = {
    update: XOR<PricingZoneUpdateWithoutAreasInput, PricingZoneUncheckedUpdateWithoutAreasInput>
    create: XOR<PricingZoneCreateWithoutAreasInput, PricingZoneUncheckedCreateWithoutAreasInput>
    where?: PricingZoneWhereInput
  }

  export type PricingZoneUpdateToOneWithWhereWithoutAreasInput = {
    where?: PricingZoneWhereInput
    data: XOR<PricingZoneUpdateWithoutAreasInput, PricingZoneUncheckedUpdateWithoutAreasInput>
  }

  export type PricingZoneUpdateWithoutAreasInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prices?: ProductZonePriceUpdateManyWithoutZoneNestedInput
  }

  export type PricingZoneUncheckedUpdateWithoutAreasInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prices?: ProductZonePriceUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type ProductCreateWithoutZonePricesInput = {
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: CampaignProductCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutZonePricesInput = {
    id?: number
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: CampaignProductUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutZonePricesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutZonePricesInput, ProductUncheckedCreateWithoutZonePricesInput>
  }

  export type PricingZoneCreateWithoutPricesInput = {
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    areas?: ZoneAreaCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneUncheckedCreateWithoutPricesInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    areas?: ZoneAreaUncheckedCreateNestedManyWithoutZoneInput
  }

  export type PricingZoneCreateOrConnectWithoutPricesInput = {
    where: PricingZoneWhereUniqueInput
    create: XOR<PricingZoneCreateWithoutPricesInput, PricingZoneUncheckedCreateWithoutPricesInput>
  }

  export type ProductUpsertWithoutZonePricesInput = {
    update: XOR<ProductUpdateWithoutZonePricesInput, ProductUncheckedUpdateWithoutZonePricesInput>
    create: XOR<ProductCreateWithoutZonePricesInput, ProductUncheckedCreateWithoutZonePricesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutZonePricesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutZonePricesInput, ProductUncheckedUpdateWithoutZonePricesInput>
  }

  export type ProductUpdateWithoutZonePricesInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: CampaignProductUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutZonePricesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: CampaignProductUncheckedUpdateManyWithoutProductNestedInput
  }

  export type PricingZoneUpsertWithoutPricesInput = {
    update: XOR<PricingZoneUpdateWithoutPricesInput, PricingZoneUncheckedUpdateWithoutPricesInput>
    create: XOR<PricingZoneCreateWithoutPricesInput, PricingZoneUncheckedCreateWithoutPricesInput>
    where?: PricingZoneWhereInput
  }

  export type PricingZoneUpdateToOneWithWhereWithoutPricesInput = {
    where?: PricingZoneWhereInput
    data: XOR<PricingZoneUpdateWithoutPricesInput, PricingZoneUncheckedUpdateWithoutPricesInput>
  }

  export type PricingZoneUpdateWithoutPricesInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    areas?: ZoneAreaUpdateManyWithoutZoneNestedInput
  }

  export type PricingZoneUncheckedUpdateWithoutPricesInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    areas?: ZoneAreaUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type CampaignProductCreateWithoutCampaignInput = {
    sortOrder?: number
    product: ProductCreateNestedOneWithoutCampaignsInput
  }

  export type CampaignProductUncheckedCreateWithoutCampaignInput = {
    id?: number
    productId: number
    sortOrder?: number
  }

  export type CampaignProductCreateOrConnectWithoutCampaignInput = {
    where: CampaignProductWhereUniqueInput
    create: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput>
  }

  export type CampaignProductCreateManyCampaignInputEnvelope = {
    data: CampaignProductCreateManyCampaignInput | CampaignProductCreateManyCampaignInput[]
    skipDuplicates?: boolean
  }

  export type CampaignAnalyticsCreateWithoutCampaignInput = {
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
  }

  export type CampaignAnalyticsUncheckedCreateWithoutCampaignInput = {
    id?: number
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
  }

  export type CampaignAnalyticsCreateOrConnectWithoutCampaignInput = {
    where: CampaignAnalyticsWhereUniqueInput
    create: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput>
  }

  export type CampaignAnalyticsCreateManyCampaignInputEnvelope = {
    data: CampaignAnalyticsCreateManyCampaignInput | CampaignAnalyticsCreateManyCampaignInput[]
    skipDuplicates?: boolean
  }

  export type CampaignProductUpsertWithWhereUniqueWithoutCampaignInput = {
    where: CampaignProductWhereUniqueInput
    update: XOR<CampaignProductUpdateWithoutCampaignInput, CampaignProductUncheckedUpdateWithoutCampaignInput>
    create: XOR<CampaignProductCreateWithoutCampaignInput, CampaignProductUncheckedCreateWithoutCampaignInput>
  }

  export type CampaignProductUpdateWithWhereUniqueWithoutCampaignInput = {
    where: CampaignProductWhereUniqueInput
    data: XOR<CampaignProductUpdateWithoutCampaignInput, CampaignProductUncheckedUpdateWithoutCampaignInput>
  }

  export type CampaignProductUpdateManyWithWhereWithoutCampaignInput = {
    where: CampaignProductScalarWhereInput
    data: XOR<CampaignProductUpdateManyMutationInput, CampaignProductUncheckedUpdateManyWithoutCampaignInput>
  }

  export type CampaignAnalyticsUpsertWithWhereUniqueWithoutCampaignInput = {
    where: CampaignAnalyticsWhereUniqueInput
    update: XOR<CampaignAnalyticsUpdateWithoutCampaignInput, CampaignAnalyticsUncheckedUpdateWithoutCampaignInput>
    create: XOR<CampaignAnalyticsCreateWithoutCampaignInput, CampaignAnalyticsUncheckedCreateWithoutCampaignInput>
  }

  export type CampaignAnalyticsUpdateWithWhereUniqueWithoutCampaignInput = {
    where: CampaignAnalyticsWhereUniqueInput
    data: XOR<CampaignAnalyticsUpdateWithoutCampaignInput, CampaignAnalyticsUncheckedUpdateWithoutCampaignInput>
  }

  export type CampaignAnalyticsUpdateManyWithWhereWithoutCampaignInput = {
    where: CampaignAnalyticsScalarWhereInput
    data: XOR<CampaignAnalyticsUpdateManyMutationInput, CampaignAnalyticsUncheckedUpdateManyWithoutCampaignInput>
  }

  export type CampaignAnalyticsScalarWhereInput = {
    AND?: CampaignAnalyticsScalarWhereInput | CampaignAnalyticsScalarWhereInput[]
    OR?: CampaignAnalyticsScalarWhereInput[]
    NOT?: CampaignAnalyticsScalarWhereInput | CampaignAnalyticsScalarWhereInput[]
    id?: IntFilter<"CampaignAnalytics"> | number
    campaignId?: IntFilter<"CampaignAnalytics"> | number
    eventType?: StringFilter<"CampaignAnalytics"> | string
    sessionId?: StringNullableFilter<"CampaignAnalytics"> | string | null
    zoneCode?: StringNullableFilter<"CampaignAnalytics"> | string | null
    city?: StringNullableFilter<"CampaignAnalytics"> | string | null
    orderId?: IntNullableFilter<"CampaignAnalytics"> | number | null
    revenue?: FloatNullableFilter<"CampaignAnalytics"> | number | null
    createdAt?: DateTimeFilter<"CampaignAnalytics"> | Date | string
  }

  export type PromotionalCampaignCreateWithoutProductsInput = {
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    analytics?: CampaignAnalyticsCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignUncheckedCreateWithoutProductsInput = {
    id?: number
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    analytics?: CampaignAnalyticsUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignCreateOrConnectWithoutProductsInput = {
    where: PromotionalCampaignWhereUniqueInput
    create: XOR<PromotionalCampaignCreateWithoutProductsInput, PromotionalCampaignUncheckedCreateWithoutProductsInput>
  }

  export type ProductCreateWithoutCampaignsInput = {
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    zonePrices?: ProductZonePriceCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutCampaignsInput = {
    id?: number
    name: string
    category: string
    tagline?: string | null
    basePrice: number
    unit: string
    image: string
    badge?: string | null
    comboPrice?: number | null
    comboLabel?: string | null
    cakeSizes?: string | null
    packetSizes?: string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    zonePrices?: ProductZonePriceUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutCampaignsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutCampaignsInput, ProductUncheckedCreateWithoutCampaignsInput>
  }

  export type PromotionalCampaignUpsertWithoutProductsInput = {
    update: XOR<PromotionalCampaignUpdateWithoutProductsInput, PromotionalCampaignUncheckedUpdateWithoutProductsInput>
    create: XOR<PromotionalCampaignCreateWithoutProductsInput, PromotionalCampaignUncheckedCreateWithoutProductsInput>
    where?: PromotionalCampaignWhereInput
  }

  export type PromotionalCampaignUpdateToOneWithWhereWithoutProductsInput = {
    where?: PromotionalCampaignWhereInput
    data: XOR<PromotionalCampaignUpdateWithoutProductsInput, PromotionalCampaignUncheckedUpdateWithoutProductsInput>
  }

  export type PromotionalCampaignUpdateWithoutProductsInput = {
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analytics?: CampaignAnalyticsUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionalCampaignUncheckedUpdateWithoutProductsInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analytics?: CampaignAnalyticsUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type ProductUpsertWithoutCampaignsInput = {
    update: XOR<ProductUpdateWithoutCampaignsInput, ProductUncheckedUpdateWithoutCampaignsInput>
    create: XOR<ProductCreateWithoutCampaignsInput, ProductUncheckedCreateWithoutCampaignsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutCampaignsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutCampaignsInput, ProductUncheckedUpdateWithoutCampaignsInput>
  }

  export type ProductUpdateWithoutCampaignsInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zonePrices?: ProductZonePriceUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutCampaignsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    basePrice?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    comboPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    comboLabel?: NullableStringFieldUpdateOperationsInput | string | null
    cakeSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetSizes?: NullableStringFieldUpdateOperationsInput | string | null
    packetPrices?: NullableJsonNullValueInput | InputJsonValue
    isAvailable?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zonePrices?: ProductZonePriceUncheckedUpdateManyWithoutProductNestedInput
  }

  export type PromotionalCampaignCreateWithoutAnalyticsInput = {
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: CampaignProductCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignUncheckedCreateWithoutAnalyticsInput = {
    id?: number
    title: string
    subtitle?: string | null
    bannerImage?: string | null
    template?: string
    displayLocation?: string
    discountType?: string
    discountValue?: number
    startDate: Date | string
    endDate: Date | string
    timezone?: string
    ctaText?: string
    ctaDestination?: string
    ctaUrl?: string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: number
    displayDelaySeconds?: number
    frequencyHours?: number
    badgeText?: string | null
    accentColor?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: CampaignProductUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type PromotionalCampaignCreateOrConnectWithoutAnalyticsInput = {
    where: PromotionalCampaignWhereUniqueInput
    create: XOR<PromotionalCampaignCreateWithoutAnalyticsInput, PromotionalCampaignUncheckedCreateWithoutAnalyticsInput>
  }

  export type PromotionalCampaignUpsertWithoutAnalyticsInput = {
    update: XOR<PromotionalCampaignUpdateWithoutAnalyticsInput, PromotionalCampaignUncheckedUpdateWithoutAnalyticsInput>
    create: XOR<PromotionalCampaignCreateWithoutAnalyticsInput, PromotionalCampaignUncheckedCreateWithoutAnalyticsInput>
    where?: PromotionalCampaignWhereInput
  }

  export type PromotionalCampaignUpdateToOneWithWhereWithoutAnalyticsInput = {
    where?: PromotionalCampaignWhereInput
    data: XOR<PromotionalCampaignUpdateWithoutAnalyticsInput, PromotionalCampaignUncheckedUpdateWithoutAnalyticsInput>
  }

  export type PromotionalCampaignUpdateWithoutAnalyticsInput = {
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: CampaignProductUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionalCampaignUncheckedUpdateWithoutAnalyticsInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    bannerImage?: NullableStringFieldUpdateOperationsInput | string | null
    template?: StringFieldUpdateOperationsInput | string
    displayLocation?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: FloatFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    timezone?: StringFieldUpdateOperationsInput | string
    ctaText?: StringFieldUpdateOperationsInput | string
    ctaDestination?: StringFieldUpdateOperationsInput | string
    ctaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    targetZones?: NullableJsonNullValueInput | InputJsonValue
    targetCities?: NullableJsonNullValueInput | InputJsonValue
    priority?: IntFieldUpdateOperationsInput | number
    displayDelaySeconds?: IntFieldUpdateOperationsInput | number
    frequencyHours?: IntFieldUpdateOperationsInput | number
    badgeText?: NullableStringFieldUpdateOperationsInput | string | null
    accentColor?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: CampaignProductUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type ProductZonePriceCreateManyProductInput = {
    id?: number
    zoneId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CampaignProductCreateManyProductInput = {
    id?: number
    campaignId: number
    sortOrder?: number
  }

  export type ProductZonePriceUpdateWithoutProductInput = {
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: PricingZoneUpdateOneRequiredWithoutPricesNestedInput
  }

  export type ProductZonePriceUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    zoneId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignProductUpdateWithoutProductInput = {
    sortOrder?: IntFieldUpdateOperationsInput | number
    campaign?: PromotionalCampaignUpdateOneRequiredWithoutProductsNestedInput
  }

  export type CampaignProductUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignProductUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    campaignId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type ZoneAreaCreateManyZoneInput = {
    id?: number
    cityName: string
    districtName?: string | null
    province?: string
    geometryKey?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductZonePriceCreateManyZoneInput = {
    id?: number
    productId: number
    sellingPrice: number
    compareAtPrice?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneAreaUpdateWithoutZoneInput = {
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneAreaUncheckedUpdateWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneAreaUncheckedUpdateManyWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityName?: StringFieldUpdateOperationsInput | string
    districtName?: NullableStringFieldUpdateOperationsInput | string | null
    province?: StringFieldUpdateOperationsInput | string
    geometryKey?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceUpdateWithoutZoneInput = {
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutZonePricesNestedInput
  }

  export type ProductZonePriceUncheckedUpdateWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductZonePriceUncheckedUpdateManyWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    compareAtPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignProductCreateManyCampaignInput = {
    id?: number
    productId: number
    sortOrder?: number
  }

  export type CampaignAnalyticsCreateManyCampaignInput = {
    id?: number
    eventType: string
    sessionId?: string | null
    zoneCode?: string | null
    city?: string | null
    orderId?: number | null
    revenue?: number | null
    createdAt?: Date | string
  }

  export type CampaignProductUpdateWithoutCampaignInput = {
    sortOrder?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutCampaignsNestedInput
  }

  export type CampaignProductUncheckedUpdateWithoutCampaignInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignProductUncheckedUpdateManyWithoutCampaignInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CampaignAnalyticsUpdateWithoutCampaignInput = {
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignAnalyticsUncheckedUpdateWithoutCampaignInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampaignAnalyticsUncheckedUpdateManyWithoutCampaignInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventType?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    zoneCode?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    revenue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use ProductCountOutputTypeDefaultArgs instead
     */
    export type ProductCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProductCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PricingZoneCountOutputTypeDefaultArgs instead
     */
    export type PricingZoneCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PricingZoneCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromotionalCampaignCountOutputTypeDefaultArgs instead
     */
    export type PromotionalCampaignCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromotionalCampaignCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProductDefaultArgs instead
     */
    export type ProductArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProductDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PricingZoneDefaultArgs instead
     */
    export type PricingZoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PricingZoneDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ZoneAreaDefaultArgs instead
     */
    export type ZoneAreaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ZoneAreaDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProductZonePriceDefaultArgs instead
     */
    export type ProductZonePriceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProductZonePriceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OrderDefaultArgs instead
     */
    export type OrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OrderDefaultArgs<ExtArgs>
    /**
     * @deprecated Use StoreSettingsDefaultArgs instead
     */
    export type StoreSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = StoreSettingsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PushSubscriberDefaultArgs instead
     */
    export type PushSubscriberArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PushSubscriberDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PushNotificationDefaultArgs instead
     */
    export type PushNotificationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PushNotificationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromotionalCampaignDefaultArgs instead
     */
    export type PromotionalCampaignArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromotionalCampaignDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CampaignProductDefaultArgs instead
     */
    export type CampaignProductArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CampaignProductDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CampaignAnalyticsDefaultArgs instead
     */
    export type CampaignAnalyticsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CampaignAnalyticsDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}