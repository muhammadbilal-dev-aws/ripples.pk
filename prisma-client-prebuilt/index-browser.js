
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('@prisma/client/runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.ProductScalarFieldEnum = {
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

exports.Prisma.PricingZoneScalarFieldEnum = {
  id: 'id',
  code: 'code',
  name: 'name',
  description: 'description',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ZoneAreaScalarFieldEnum = {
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

exports.Prisma.ProductZonePriceScalarFieldEnum = {
  id: 'id',
  productId: 'productId',
  zoneId: 'zoneId',
  sellingPrice: 'sellingPrice',
  compareAtPrice: 'compareAtPrice',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.OrderScalarFieldEnum = {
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

exports.Prisma.StoreSettingsScalarFieldEnum = {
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

exports.Prisma.PushSubscriberScalarFieldEnum = {
  id: 'id',
  endpoint: 'endpoint',
  subscription: 'subscription',
  zone: 'zone',
  city: 'city',
  userAgent: 'userAgent',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PushNotificationScalarFieldEnum = {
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

exports.Prisma.PromotionalCampaignScalarFieldEnum = {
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

exports.Prisma.CampaignProductScalarFieldEnum = {
  id: 'id',
  campaignId: 'campaignId',
  productId: 'productId',
  sortOrder: 'sortOrder'
};

exports.Prisma.CampaignAnalyticsScalarFieldEnum = {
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

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.JsonNullValueInput = {
  JsonNull: Prisma.JsonNull
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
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

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
