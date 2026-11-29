import { getForeground } from "./lib/theme";
import {
  Admin,
  Answers,
  BusinessAddress,
  BusinessHours,
  GoogleFont,
  Settings,
  Theme,
} from "./schema";

export const InterFont: GoogleFont = {
  family: "Inter",
  variants: [
    "100",
    "200",
    "300",
    "regular",
    "500",
    "600",
    "700",
    "800",
    "900",
    "100italic",
    "200italic",
    "300italic",
    "italic",
    "500italic",
    "600italic",
    "700italic",
    "800italic",
    "900italic",
  ],
  subsets: [
    "cyrillic",
    "cyrillic-ext",
    "greek",
    "greek-ext",
    "latin",
    "latin-ext",
    "vietnamese",
  ],
  version: "v20",
  lastModified: "2025-09-10",
  files: {
    "100":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf",
    "200":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuDyfMZhrib2Bg-4.ttf",
    "300":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuOKfMZhrib2Bg-4.ttf",
    "500":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fMZhrib2Bg-4.ttf",
    "600":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf",
    "700":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZhrib2Bg-4.ttf",
    "800":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuDyYMZhrib2Bg-4.ttf",
    "900":
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuBWYMZhrib2Bg-4.ttf",
    regular:
      "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf",
    "100italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTc2dphjZ-Ek-7MeA.ttf",
    "200italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTcWdthjZ-Ek-7MeA.ttf",
    "300italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTch9thjZ-Ek-7MeA.ttf",
    italic:
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTc2dthjZ-Ek-7MeA.ttf",
    "500italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTc69thjZ-Ek-7MeA.ttf",
    "600italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTcB9xhjZ-Ek-7MeA.ttf",
    "700italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTcPtxhjZ-Ek-7MeA.ttf",
    "800italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTcWdxhjZ-Ek-7MeA.ttf",
    "900italic":
      "https://fonts.gstatic.com/s/inter/v20/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTccNxhjZ-Ek-7MeA.ttf",
  },
  category: "sans-serif",
  kind: "webfonts#webfont",
  menu: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZlhjQ.ttf",
};

const business_addresses: BusinessAddress[] = [
  {
    location_id: 0,
    location_nickname: "",
    location_address: {
      street_number: "123",
      street_name: "North Main Street",
      city: "Chicago",
      state: "Illinois",
      state_code: "IL",
      zip_code: "60600",
      country: "United States",
      formatted_address: "123 North Main Street, Chicago, IL 60600, USA",
    },
  },
];
const billing_address = business_addresses[0].location_address;
const hours: BusinessHours[] = business_addresses.map(
  (address: BusinessAddress) => ({
    location_id: address.location_id,
    location_hours: null,
  }),
);

const [primary_color, secondary_color] = ["#b5451b", "#f5f5f5"]; // Primary color is "Terracotta"

const theme: Theme = {
  platform_theme: "basic",
  primary_logo_url: null,
  secondary_logo_url: null,
  primary_color,
  primary_color_foreground: getForeground(primary_color),
  secondary_color,
  secondary_color_foreground: getForeground(secondary_color),
  primary_font: InterFont,
  secondary_font: InterFont,
  letter_spacing: 0,
  padding: 0.25,
  radius: "Default",
  is_dark_mode_enabled: false,
};
const admin: Admin = {
  first_name: "John",
  last_name: "Doe",
  phone: 17735550100,
  email: "john@test.com",
};
const settings: Settings = {
  is_menu_page_enabled: true,
  online_order_minimum: 0.0,
  is_online_ordering_enabled: true,
  is_scheduled_ordering_enabled: false,
  is_group_ordering_enabled: false,
  is_pos_enabled: false,
  is_reservations_enabled: false,
  is_bill_splitting_enabled: false,
  is_customer_accounts_enabled: true,
  is_rewards_enabled: true,
  is_shop_page_enabled: false,
  is_catering_enabled: true,
  payment_provider: "stripe",
  payment_account_id: "acct_1UeONkRXwRTOkYf3",
  is_payment_charges_enabled: true,
  is_payment_details_submitted: true,
};

export const exampleOrgId = "org_3EUnXGKFGGqs8w2mABeVmtTPLog";
export const exmampleAnswers: Answers = {
  name: "Example Restaurant",
  tagline: "An example tagline.",
  description:
    "Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolor sit amet consectetur adipiscing elit quisque faucibus.",
  phone: 13125550100,
  email: "test@example.com",
  slug: "demo",
  site_urls: ["https://demo.eatfea.st"],
  category: "Restaurant",
  location_type: "single-unit",
  is_business_open: true,
  hours,
  business_addresses,
  billing_address,
  theme,
  admin,
  settings,
};
