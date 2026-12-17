import "server-only";
import { deleteModel, model, models, Schema } from "mongoose";

const categorySchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, default: "", maxlength: 500 },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });

const weaponImageSchema = new Schema({
  url: { type: String, required: true },
  mediaId: { type: Schema.Types.ObjectId, ref: "Media", default: null },
  order: { type: Number, required: true, min: 0 },
}, { _id: false });

const weaponSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  description: { type: String, default: "", maxlength: 10000 },
  images: { type: [weaponImageSchema], default: [], validate: [(images: unknown[]) => images.length <= 10, "A weapon can have up to 10 photos."] },
  specs: {
    steelType: { type: String, default: "" }, hardness: { type: String, default: "" },
    overallLength: { type: String, default: "" }, bladeLength: { type: String, default: "" },
    handleMaterial: { type: String, default: "" }, sheathMaterial: { type: String, default: "" },
  },
  onSale: { type: Boolean, default: false }, featured: { type: Boolean, default: false }, bestSeller: { type: Boolean, default: false },
}, { timestamps: true });
weaponSchema.index({ title: "text", description: "text" });

const bannerSchema = new Schema({
  singleton: { type: String, default: "store", unique: true },
  headline: { type: String, default: "", maxlength: 140 }, subtext: { type: String, default: "", maxlength: 500 },
  imageUrl: { type: String, default: "" }, ctaText: { type: String, default: "Shop the collection", maxlength: 60 },
  targetUrl: { type: String, default: "/" }, active: { type: Boolean, default: false },
}, { timestamps: true });

const adminSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true }, authVersion: { type: Number, default: 0 },
}, { timestamps: true });

const mediaSchema = new Schema({ data: { type: Buffer, required: true }, contentType: { type: String, enum: ["image/webp"], default: "image/webp" }, filename: { type: String, default: "image.webp" }, size: { type: Number, required: true } }, { timestamps: true });

export const CategoryModel = models.Category || model("Category", categorySchema);
const existingWeaponImagesPath = models.Weapon?.schema.path("images") as { schema?: Schema } | undefined;
if (models.Weapon && !existingWeaponImagesPath?.schema) deleteModel("Weapon");
export const WeaponModel = models.Weapon || model("Weapon", weaponSchema);
export const BannerModel = models.Banner || model("Banner", bannerSchema);
export const AdminModel = models.Admin || model("Admin", adminSchema);
export const MediaModel = models.Media || model("Media", mediaSchema);
