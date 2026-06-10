import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Search, X, LayoutGrid, List, SlidersHorizontal, ArrowUp, ChevronDown, ChevronUp } from "lucide-react";

// ─────────────────────────────────────────────────────────────
//  CONSTANTS
// ─────────────────────────────────────────────────────────────
const INVITE_CODE = "3qpuq";
const INVITE_LINK = `https://m.lolobuy.com/index?inviteCode=${INVITE_CODE}`;
const PER_PAGE = 24;
const makeLink = (id) =>
  `https://www.lolobuy.com/productDetail/1777396409806117?url=https://weidian.com/item.html?itemID=${id}&inviteCode=${INVITE_CODE}`;

// ─────────────────────────────────────────────────────────────
//  THEME
// ─────────────────────────────────────────────────────────────
const T = {
  bg:           "#06060d",
  surface:      "#0c0c18",
  surfaceAlt:   "#10101f",
  surfaceHover: "#14142a",
  border:       "rgba(255,255,255,0.06)",
  borderBright: "rgba(255,255,255,0.12)",
  accent:       "#a8ff78",
  accent2:      "#78ffd6",
  accentDim:    "rgba(168,255,120,0.08)",
  text:         "#ededf0",
  textSub:      "#b0b0c0",
  muted:        "#585870",
  dim:          "#252538",
  price:        "#a8ff78",
  lux:          "#d4a843",
  budget:       "#a8ff78",
};

// ─────────────────────────────────────────────────────────────
//  BRAND ACCENT COLORS
// ─────────────────────────────────────────────────────────────
const BRAND_COLORS = {
  Balenciaga:"#2563eb", Jordan:"#dc2626", Nike:"#f97316",
  Adidas:"#d4d4d4", Dior:"#7fb3d4", "Louis Vuitton":"#d4a820",
  Chanel:"#c9aa71", "Rick Owens":"#9b7fb0", Supreme:"#e81818",
  Bape:"#4ade80", "Chrome Hearts":"#d97706", "Stone Island":"#60b4d4",
  "New Balance":"#dc2626", Essentials:"#c4a882", Goyard:"#d4a843",
  UGG:"#c4a882", ASICS:"#3b82f6", Salomon:"#f97316",
  Birkenstock:"#ca8a04", "Hermès":"#ea580c", Gucci:"#16a34a",
  "Off-White":"#e8e0cc", Valentino:"#dc2626", Burberry:"#b5a26e",
  Lanvin:"#6366f1", "Alexander McQueen":"#888888", "Golden Goose":"#c4a882",
  Amiri:"#888888", "Maison Margiela":"#d4d4d4", CDG:"#dc2626",
  Converse:"#d4d4d4", Vlone:"#f97316", Vans:"#d4d4d4",
  Timberland:"#ca8a04", Sp5der:"#d946ef", "Ralph Lauren":"#1d4ed8",
  "Maison Mihara":"#888888", "Christian Louboutin":"#dc2626",
  "Palace":"#f97316", "Sacai":"#888888", "Corteiz":"#4ade80",
  "Bad Bunny":"#a8ff78", "Wales Bonner":"#888888", "CLOT":"#dc2626",
  "Bottega Veneta":"#8B9467", "MLB":"#dc2626",
};
const bc = (brand) => BRAND_COLORS[brand] || T.accent;

// ─────────────────────────────────────────────────────────────
//  PRODUCT IMAGES
// ─────────────────────────────────────────────────────────────
const IMGS = {
  1:"https://cdn-images.yvesbuy.com/cdn/square_sm/8ebe8f2a-78c3-47a5-af49-ed6c74a28b39.webp",
  2:"https://cdn-images.yvesbuy.com/cdn/square_sm/811412dd-5fcc-4d73-a75a-adfdd5b6069f.webp",
  3:"https://cdn-images.yvesbuy.com/cdn/square_sm/c863a18c-a240-4dad-8064-8eeeb50ffba6.webp",
  4:"https://cdn-images.yvesbuy.com/cdn/square_sm/1f576f71-3f61-4106-9738-cf4d5f824b05.webp",
  5:"https://cdn-images.yvesbuy.com/cdn/square_sm/ee6b9f4d-2f44-4a11-b8d1-fb6ff0a0bd62.webp",
  6:"https://cdn-images.yvesbuy.com/cdn/square_sm/7c8b7ca5-700a-43d6-99b2-564329962fda.webp",
  7:"https://cdn-images.yvesbuy.com/cdn/square_sm/7c04b939-1326-4e8a-8ecd-de4fb9c1eb04.webp",
  8:"https://cdn-images.yvesbuy.com/cdn/square_sm/3db27bc1-ef97-4f12-a307-05701e5af808.webp",
  9:"https://cdn-images.yvesbuy.com/cdn/square_sm/76df2189-5301-4ab0-adf5-60ca94793640.webp",
  10:"https://cdn-images.yvesbuy.com/cdn/square_sm/3ff88d64-3ef0-47bb-b430-d6eee37b1315.webp",
  11:"https://cdn-images.yvesbuy.com/cdn/square_sm/a6550c67-ec76-4079-a8eb-393871de521f.webp",
  12:"https://cdn-images.yvesbuy.com/cdn/square_sm/059a2191-9505-4803-80c5-4a5125f5f2f5.webp",
  13:"https://cdn-images.yvesbuy.com/cdn/square_sm/17afe762-b87d-4adb-b31a-9cde37412359.webp",
  14:"https://cdn-images.yvesbuy.com/cdn/square_sm/7c2675a5-b999-4afd-8a74-b012be9c28b7.webp",
  15:"https://cdn-images.yvesbuy.com/cdn/square_sm/cf44baab-014e-42b3-a941-83f2a2100291.webp",
  16:"https://cdn-images.yvesbuy.com/cdn/square_sm/26989767-44f4-4e7c-988c-0f246d60b827.webp",
  17:"https://cdn-images.yvesbuy.com/cdn/square_sm/ee0a0ea4-d44d-4702-ad6e-5c905ec67b76.webp",
  18:"https://cdn-images.yvesbuy.com/cdn/square_sm/e869b45b-f62b-4196-a31f-384791a5da31.webp",
  19:"https://cdn-images.yvesbuy.com/cdn/square_sm/d9077d02-5987-4d6d-b488-0a63406d53ab.webp",
  20:"https://cdn-images.yvesbuy.com/cdn/square_sm/a6527630-191b-4af3-9d22-21c7d1ee0995.webp",
  21:"https://cdn-images.yvesbuy.com/cdn/square_sm/0302a5bb-25d8-4e9a-b314-d3d06cc144c6.webp",
  22:"https://cdn-images.yvesbuy.com/cdn/square_sm/9cc35079-69cf-4b29-83c2-4029cfb33ecc.webp",
  23:"https://cdn-images.yvesbuy.com/cdn/square_sm/89f501a1-62ba-4053-8e66-d747cfb0f4d2.webp",
  24:"https://cdn-images.yvesbuy.com/cdn/square_sm/e37b9115-5a70-4bb0-9cdb-98d32dbdd73d.webp",
  25:"https://cdn-images.yvesbuy.com/cdn/square_sm/e31b6f9f-59dc-45d8-989d-85dd972a2cd3.webp",
  26:"https://cdn-images.yvesbuy.com/cdn/square_sm/8a0acaf9-3d69-4310-afec-621be460b2a9.webp",
  27:"https://cdn-images.yvesbuy.com/cdn/square_sm/10625ed7-8738-4ef9-b452-712b3bf29d60.webp",
  28:"https://cdn-images.yvesbuy.com/cdn/square_sm/6fb74ad1-fa10-45d1-9477-726369474d15.webp",
  29:"https://cdn-images.yvesbuy.com/cdn/square_sm/109f3228-be68-4b6f-aa22-05b53e3b8a2d.webp",
  30:"https://cdn-images.yvesbuy.com/cdn/square_sm/0f89c4ca-d56e-452e-8d33-bf2a1344f117.webp",
  31:"https://cdn-images.yvesbuy.com/cdn/square_sm/3eac944a-db2b-4306-8dee-8fb8bef3ac49.webp",
  32:"https://cdn-images.yvesbuy.com/cdn/square_sm/b456ad3d-83c0-4dfb-9f10-d6f6802e9368.webp",
  33:"https://cdn-images.yvesbuy.com/cdn/square_sm/0e086323-bc74-4707-9b9b-5570893c277a.webp",
  34:"https://cdn-images.yvesbuy.com/cdn/square_sm/b27938db-2550-4c5e-9dff-57ee72f65e94.webp",
  35:"https://cdn-images.yvesbuy.com/cdn/square_sm/b4cb231a-b57f-4fec-a162-c77067011c20.webp",
  36:"https://cdn-images.yvesbuy.com/cdn/square_sm/440a3926-3659-4191-9294-461ec433a204.webp",
  37:"https://cdn-images.yvesbuy.com/cdn/square_sm/ea4510e9-3bc3-4334-9720-7324556afbc6.webp",
  38:"https://cdn-images.yvesbuy.com/cdn/square_sm/5b8bc1d5-72ea-4224-abda-54222c41ccbb.webp",
  39:"https://cdn-images.yvesbuy.com/cdn/square_sm/d0234586-c575-4347-8c65-d5114d218b98.webp",
  40:"https://cdn-images.yvesbuy.com/cdn/square_sm/4e3f86b0-77ac-4177-a598-4bf3cb6abef5.webp",
  41:"https://cdn-images.yvesbuy.com/cdn/square_sm/323e95cd-be2c-4b03-8a48-3c53448f197c.webp",
  42:"https://cdn-images.yvesbuy.com/cdn/square_sm/2b660200-2e1a-44f1-814a-60bd923a2730.webp",
  43:"https://cdn-images.yvesbuy.com/cdn/square_sm/72bd9d72-c60b-4883-b869-72b518929b0e.webp",
  44:"https://cdn-images.yvesbuy.com/cdn/square_sm/eb4125c3-8add-42da-a491-ad5bd019ef49.webp",
  45:"https://cdn-images.yvesbuy.com/cdn/square_sm/1fd8e571-909a-434c-8e16-a07664b95370.webp",
  46:"https://cdn-images.yvesbuy.com/cdn/square_sm/b422f1fb-26c6-46bf-a018-ec11239d1c9b.webp",
  47:"https://cdn-images.yvesbuy.com/cdn/square_sm/4502afa4-1898-4e03-bfe1-07f84e17d18f.webp",
  48:"https://cdn-images.yvesbuy.com/cdn/square_sm/dd3cee42-84e9-419c-a537-bcbb5b4cf5cf.webp",
  49:"https://cdn-images.yvesbuy.com/cdn/square_sm/9c0b25ad-3b4b-4f35-a228-1aef0776fe07.webp",
  50:"https://cdn-images.yvesbuy.com/cdn/square_sm/99248cd4-fee2-48f6-a9e4-8006ca226aa0.webp",
  51:"https://cdn-images.yvesbuy.com/cdn/square_sm/b455f07c-c496-4cd1-8f98-e14ec8cf7921.webp",
  52:"https://cdn-images.yvesbuy.com/cdn/square_sm/e21da089-9b31-46f4-b80b-a92f557550ab.webp",
  53:"https://cdn-images.yvesbuy.com/cdn/square_sm/30e39921-4c08-42ea-96d4-4b0c7805180b.webp",
  54:"https://cdn-images.yvesbuy.com/cdn/square_sm/5982cb44-ce95-4f5b-8e9b-e64c55968b1d.webp",
  55:"https://cdn-images.yvesbuy.com/cdn/square_sm/648c8df7-c4c6-4b6c-be21-23fa79d2ba37.webp",
  56:"https://cdn-images.yvesbuy.com/cdn/square_sm/af553ed4-b9dd-4422-a88c-7fb78cff4f7a.webp",
  57:"https://cdn-images.yvesbuy.com/cdn/square_sm/90e24982-1a05-4cd1-b9ea-b3e80bb3f62b.webp",
  58:"https://cdn-images.yvesbuy.com/cdn/square_sm/e9752c37-dcde-4e2c-b0f5-8c0090500e7b.webp",
  59:"https://cdn-images.yvesbuy.com/cdn/square_sm/2da180ad-df70-4775-946b-d861156d4e19.webp",
  60:"https://cdn-images.yvesbuy.com/cdn/square_sm/eb964890-d5af-434c-8815-56a7efe9799e.webp",
  61:"https://cdn-images.yvesbuy.com/cdn/square_sm/c4eec827-149a-4036-a21b-22c7ff474803.webp",
  62:"https://cdn-images.yvesbuy.com/cdn/square_sm/e5d17e09-9fb8-4af9-93a3-912bca5ac49d.webp",
  63:"https://cdn-images.yvesbuy.com/cdn/square_sm/36965647-f927-45e0-96df-c7dccd9bc4d4.webp",
  64:"https://cdn-images.yvesbuy.com/cdn/square_sm/c02b32e7-c03c-41dc-ab70-169c80570551.webp",
  65:"https://cdn-images.yvesbuy.com/cdn/square_sm/74a7e0e8-c50d-4c14-a74c-be6d43453ab3.webp",
  66:"https://cdn-images.yvesbuy.com/cdn/square_sm/b3f49dc3-8760-4637-9974-4d0eb2bfe441.webp",
  67:"https://cdn-images.yvesbuy.com/cdn/square_sm/9095cc74-667b-4209-9461-98b3305a2467.webp",
  68:"https://cdn-images.yvesbuy.com/cdn/square_sm/253ec0e7-f9ec-43f0-a41f-ee03cc637085.webp",
  69:"https://cdn-images.yvesbuy.com/cdn/square_sm/10696c80-fadb-436c-a5f3-759c4a3eb070.webp",
  70:"https://cdn-images.yvesbuy.com/cdn/square_sm/9438160a-793e-4576-a896-e955fc2a39eb.webp",
  71:"https://cdn-images.yvesbuy.com/cdn/square_sm/c7bf8f51-ad38-4ffb-9384-6d8dc222b5d3.webp",
  72:"https://cdn-images.yvesbuy.com/cdn/square_sm/47ef047a-e739-4910-a0ea-11ca93fcb958.webp",
  73:"https://cdn-images.yvesbuy.com/cdn/square_sm/b6b3653f-1911-4a5d-b41e-21874e0faadd.webp",
  74:"https://cdn-images.yvesbuy.com/cdn/square_sm/0bb19d0b-3710-41a2-8fd1-ce3c4723b417.webp",
  75:"https://cdn-images.yvesbuy.com/cdn/square_sm/b6923f9e-3e82-4614-b54c-1b208fc98ed8.webp",
  76:"https://cdn-images.yvesbuy.com/cdn/square_sm/9cb49b22-1ed1-4fb7-8e5e-517f01b15a59.webp",
  77:"https://cdn-images.yvesbuy.com/cdn/square_sm/e13108aa-65c8-4055-a835-43d7e0579fd0.webp",
  78:"https://cdn-images.yvesbuy.com/cdn/square_sm/925fbe40-7172-4963-b086-84fe04cd4518.webp",
  79:"https://cdn-images.yvesbuy.com/cdn/square_sm/6d4ae597-a51f-42fb-93cf-42ec9d8eb6c7.webp",
  80:"https://cdn-images.yvesbuy.com/cdn/square_sm/70daa4b0-9697-45b6-90b1-753311f7ed20.webp",
  81:"https://cdn-images.yvesbuy.com/cdn/square_sm/27a9234e-5404-47cc-acd5-52e950895f59.webp",
  82:"https://cdn-images.yvesbuy.com/cdn/square_sm/cd2dd149-6d4d-42ce-946f-9f6a7438d274.webp",
  83:"https://cdn-images.yvesbuy.com/cdn/square_sm/ffac6eb7-aa6f-4726-9a0a-dc4daacd9796.webp",
  84:"https://cdn-images.yvesbuy.com/cdn/square_sm/9039e344-a19f-459b-9e34-34aae76414ec.webp",
  85:"https://cdn-images.yvesbuy.com/cdn/square_sm/c26eda9b-0641-4616-9eb6-2e5cf60caaf1.webp",
  86:"https://cdn-images.yvesbuy.com/cdn/square_sm/3d64d284-c589-4def-a88e-c1f33401d15c.webp",
  87:"https://cdn-images.yvesbuy.com/cdn/square_sm/14adcebf-9015-4311-8f09-7f63102b30c9.webp",
  88:"https://cdn-images.yvesbuy.com/cdn/square_sm/11d2578c-05f8-4bbd-b16c-af9251a4ecdb.webp",
  89:"https://cdn-images.yvesbuy.com/cdn/square_sm/2daf461e-d871-48a6-9852-04d1ca243f19.webp",
  90:"https://cdn-images.yvesbuy.com/cdn/square_sm/661090e8-3149-45ac-ad73-2e3adeb5d9c3.webp",
  91:"https://cdn-images.yvesbuy.com/cdn/square_sm/55bf6503-47c9-44d2-8e92-a9dc3987d29f.webp",
  92:"https://cdn-images.yvesbuy.com/cdn/square_sm/ac6ac275-cfab-40cb-923f-1ee11c345642.webp",
  93:"https://cdn-images.yvesbuy.com/cdn/square_sm/7cf3c086-4c70-42b4-a9e0-04b8d8b945ce.webp",
  94:"https://cdn-images.yvesbuy.com/cdn/square_sm/1caddd3a-3117-4113-a782-0fca6a1562cb.webp",
  95:"https://cdn-images.yvesbuy.com/cdn/square_sm/3d4fd579-2be2-4842-8948-687186b3c73e.webp",
  96:"https://cdn-images.yvesbuy.com/cdn/square_sm/33d7b73c-3c58-4fb2-bcf1-7bc5710205e4.webp",
  97:"https://cdn-images.yvesbuy.com/cdn/square_sm/0a1a8e5c-9684-4b58-8cbd-f4420ace5d01.webp",
  98:"https://cdn-images.yvesbuy.com/cdn/square_sm/ef8bde6d-d619-44eb-a7af-82fa68932a38.webp",
  99:"https://cdn-images.yvesbuy.com/cdn/square_sm/94236ee4-7665-4ffb-acbf-b7b37d5c0dfb.webp",
  100:"https://cdn-images.yvesbuy.com/cdn/square_sm/0cd68cd9-5fff-4258-9c6e-5b4f2442977e.webp",
  101:"https://cdn-images.yvesbuy.com/cdn/square_sm/ff2c4d86-7986-4a87-b6fc-4f1ec5c974b0.webp",
  102:"https://cdn-images.yvesbuy.com/cdn/square_sm/08e1f63b-dadf-46d4-9cf9-017bca3c892a.webp",
  103:"https://cdn-images.yvesbuy.com/cdn/square_sm/51d5896b-3fdc-4849-bb7f-1fb6003cef15.webp",
  104:"https://cdn-images.yvesbuy.com/cdn/square_sm/9387b993-f399-4804-8788-b3f78bc439e6.webp",
  105:"https://cdn-images.yvesbuy.com/cdn/square_sm/00d758c0-aed9-44e6-859b-edff655193fd.webp",
  106:"https://cdn-images.yvesbuy.com/cdn/square_sm/8f9205b9-5313-40bd-89d6-3c99e54099b3.webp",
  107:"https://cdn-images.yvesbuy.com/cdn/square_sm/89505103-5502-44cf-974a-d34e039e3d0d.webp",
  108:"https://cdn-images.yvesbuy.com/cdn/square_sm/a21699a8-4902-425f-beb1-d1d217aef9d2.webp",
  109:"https://cdn-images.yvesbuy.com/cdn/square_sm/7221d5c2-67be-4b7e-a9b0-9cc08b67715f.webp",
  110:"https://cdn-images.yvesbuy.com/cdn/square_sm/0b9c04b0-5dea-4a4e-8402-c95df000a26d.webp",
  111:"https://cdn-images.yvesbuy.com/cdn/square_sm/bc862aa8-64ae-470a-965f-c13d5a68ffcc.webp",
  112:"https://cdn-images.yvesbuy.com/cdn/square_sm/6c22c0e3-2d43-4729-bcdc-c3d70fb34e98.webp",
  113:"https://cdn-images.yvesbuy.com/cdn/square_sm/8d06b9fb-5496-4781-833e-8982720a85c0.webp",
  114:"https://cdn-images.yvesbuy.com/cdn/square_sm/4b8f4663-2d4a-4978-8c63-3c56dc1701ad.webp",
  115:"https://cdn-images.yvesbuy.com/cdn/square_sm/b70cf5c3-fe1c-406f-802b-bc3e2c5d1e30.webp",
  116:"https://cdn-images.yvesbuy.com/cdn/square_sm/d95edfa0-4c7f-4612-ac51-298cdff61eac.webp",
  117:"https://cdn-images.yvesbuy.com/cdn/square_sm/17ddc576-0ab3-4e87-9026-79162d4a3bce.webp",
  118:"https://cdn-images.yvesbuy.com/cdn/square_sm/06b18221-676b-4aee-88a4-82787e390ae4.webp",
  119:"https://cdn-images.yvesbuy.com/cdn/square_sm/88be3b29-2c5b-44bd-b7b2-0a6966c629e9.webp",
  120:"https://cdn-images.yvesbuy.com/cdn/square_sm/03fb2c77-abf0-46d7-b788-9b4f8973d53f.webp",
  121:"https://cdn-images.yvesbuy.com/cdn/square_sm/a09cfec8-d66f-4fda-b43c-36787383b3f0.webp",
  122:"https://cdn-images.yvesbuy.com/cdn/square_sm/e7d7e89d-71ca-4d3a-ab68-81c387f51c94.webp",
  123:"https://cdn-images.yvesbuy.com/cdn/square_sm/131c59f5-96d5-4781-944a-017a1a8ce0b2.webp",
  124:"https://cdn-images.yvesbuy.com/cdn/square_sm/0321e621-a552-48ca-a187-fd22da9be0c7.webp",
  125:"https://cdn-images.yvesbuy.com/cdn/square_sm/3417b485-4be5-48b0-9b6f-469a5fc9b918.webp",
  126:"https://cdn-images.yvesbuy.com/cdn/square_sm/a7289841-5e6a-4e2d-9c51-86dd9316a712.webp",
  127:"https://cdn-images.yvesbuy.com/cdn/square_sm/b35adb8c-565c-4509-8257-9523f2915727.webp",
  128:"https://cdn-images.yvesbuy.com/cdn/square_sm/5e5e5b6d-bea6-4556-be03-195bb6c2bd86.webp",
  129:"https://cdn-images.yvesbuy.com/cdn/square_sm/2e54d562-f536-4ce4-82d2-2b1249173930.webp",
  130:"https://cdn-images.yvesbuy.com/cdn/square_sm/4b107433-2f07-417a-93e7-ed0fa6ec1986.webp",
  131:"https://cdn-images.yvesbuy.com/cdn/square_sm/9cd1e16b-0a7f-428b-902c-594f9a99deae.webp",
  132:"https://cdn-images.yvesbuy.com/cdn/square_sm/57b88af9-ce26-476e-9b43-81471668e39f.webp",
  133:"https://cdn-images.yvesbuy.com/cdn/square_sm/80bd3c22-92ca-4c65-9397-d4e51b614d65.webp",
  134:"https://cdn-images.yvesbuy.com/cdn/square_sm/213a5e68-909f-4109-953a-49fad0ff8689.webp",
  135:"https://cdn-images.yvesbuy.com/cdn/square_sm/865347bf-36aa-40e9-a203-4f2346607150.webp",
  136:"https://cdn-images.yvesbuy.com/cdn/square_sm/ab179e6b-6bf9-4000-b129-74d13a181839.webp",
  137:"https://cdn-images.yvesbuy.com/cdn/square_sm/1f7e2b8c-0055-46c7-82ee-108fd857efb2.webp",
  138:"https://cdn-images.yvesbuy.com/cdn/square_sm/10f2131f-2c23-4dee-9c90-200f04bc842b.webp",
  139:"https://cdn-images.yvesbuy.com/cdn/square_sm/988b79ec-e6a6-4773-8e64-94541870dc2d.webp",
  140:"https://cdn-images.yvesbuy.com/cdn/square_sm/ffa94dfd-59db-4c3e-8666-f1326c983a99.webp",
  141:"https://cdn-images.yvesbuy.com/cdn/square_sm/0d23c9e9-c825-4b06-a777-c4d8918035fc.webp",
  142:"https://cdn-images.yvesbuy.com/cdn/square_sm/4aaa04e4-f5e5-4c13-b782-e4f1f5b1f29f.webp",
  143:"https://cdn-images.yvesbuy.com/cdn/square_sm/a97a99c7-c191-40ff-a8b5-4923f686b862.webp",
  144:"https://cdn-images.yvesbuy.com/cdn/square_sm/107db1f2-b847-48f2-b181-a3c1b5e29126.webp",
  145:"https://cdn-images.yvesbuy.com/cdn/square_sm/686f9506-62fc-43f8-8f32-ebdeee5660d3.webp",
  146:"https://cdn-images.yvesbuy.com/cdn/square_sm/70c52641-7f69-43e8-8f91-55b085aad861.webp",
  147:"https://cdn-images.yvesbuy.com/cdn/square_sm/04c93201-1ac9-4d89-bcab-3ddd5f4161da.webp",
  148:"https://cdn-images.yvesbuy.com/cdn/square_sm/8e605e6b-2b71-4947-9774-a4811cc4e04f.webp",
  149:"https://cdn-images.yvesbuy.com/cdn/square_sm/06639178-e1cc-4eeb-97c5-03935b4c31fa.webp",
  150:"https://cdn-images.yvesbuy.com/cdn/square_sm/89ecbd44-98bb-4575-8edf-b385b9d9c433.webp",
  151:"https://cdn-images.yvesbuy.com/cdn/square_sm/5b839241-4c43-4d73-a76d-0df5ec56579a.webp",
  152:"https://cdn-images.yvesbuy.com/cdn/square_sm/e4cd0076-1319-41e9-9707-a00b23a9f357.webp",
  153:"https://cdn-images.yvesbuy.com/cdn/square_sm/d9446604-8d7b-40f9-af10-dbdc4e5e6440.webp",
  154:"https://cdn-images.yvesbuy.com/cdn/square_sm/9a7f46da-e3dc-4cce-b866-7a90ffb012f2.webp",
  155:"https://cdn-images.yvesbuy.com/cdn/square_sm/c669d422-07f4-4a5c-9aff-5390e5ae2369.webp",
  156:"https://cdn-images.yvesbuy.com/cdn/square_sm/48875bc3-fa3f-4281-863e-3b1085c8217e.webp",
  157:"https://cdn-images.yvesbuy.com/cdn/square_sm/872d0b49-571c-42e3-96ab-3d88dda5e615.webp",
  158:"https://cdn-images.yvesbuy.com/cdn/square_sm/de259149-c242-4dc5-8459-56c6b5b24618.webp",
  159:"https://cdn-images.yvesbuy.com/cdn/square_sm/bd02c7a5-ff9c-4ab1-95bf-29e00aa5eca0.webp",
  160:"https://cdn-images.yvesbuy.com/cdn/square_sm/cc9eee94-8830-42c3-bf86-9edd7e654809.webp",
  161:"https://cdn-images.yvesbuy.com/cdn/square_sm/13a6c5b0-bcee-4268-a3d1-0e949e138e52.webp",
  162:"https://cdn-images.yvesbuy.com/cdn/square_sm/8d701432-a5c0-4cee-92a9-faf02e1f0ae6.webp",
  163:"https://cdn-images.yvesbuy.com/cdn/square_sm/04c93201-1ac9-4d89-bcab-3ddd5f4161da.webp",
  164:"https://cdn-images.yvesbuy.com/cdn/square_sm/784ab5d0-95df-43c4-8869-5ee252b4bc9e.webp",
  165:"https://cdn-images.yvesbuy.com/cdn/square_sm/ccf9af50-a936-4440-80df-cf5c41f4058f.webp",
  166:"https://cdn-images.yvesbuy.com/cdn/square_sm/1e579561-f7d6-468c-b713-20a3bfa0b39b.webp",
  167:"https://cdn-images.yvesbuy.com/cdn/square_sm/094c9e2d-125f-41c7-865c-9ea53eca2379.webp",
  168:"https://cdn-images.yvesbuy.com/cdn/square_sm/d5dc50e0-6a96-43f2-a33a-99af34ca15dd.webp",
  169:"https://cdn-images.yvesbuy.com/cdn/square_sm/8a4faaa0-ad06-47d3-a1c5-9d410071cd49.webp",
  170:"https://cdn-images.yvesbuy.com/cdn/square_sm/92489e06-1510-4a3e-837f-e258298c5385.webp",
  171:"https://cdn-images.yvesbuy.com/cdn/square_sm/bd3a72c8-d0e1-45a5-980d-70f1c5c9cca1.webp",
  172:"https://cdn-images.yvesbuy.com/cdn/square_sm/9039e344-a19f-459b-9e34-34aae76414ec.webp",
  173:"https://cdn-images.yvesbuy.com/cdn/square_sm/3ebd0f66-723b-49d2-b1c4-b72bdcfd81c2.webp",
  174:"https://cdn-images.yvesbuy.com/cdn/square_sm/841b7d13-eec5-4110-89a4-c1cf8d8f8162.webp",
  175:"https://cdn-images.yvesbuy.com/cdn/square_sm/8bacca48-fe73-4c75-86b1-dcfc084e1d02.webp",
  176:"https://cdn-images.yvesbuy.com/cdn/square_sm/cad854c7-08e6-40a9-b968-14074be625e8.webp",
  177:"https://cdn-images.yvesbuy.com/cdn/square_sm/21b00edb-3f0c-4337-936c-33972cc1abd3.webp",
  178:"https://cdn-images.yvesbuy.com/cdn/square_sm/eaa62d3d-db41-44b5-b1f9-0b15fced17fe.webp",
  179:"https://cdn-images.yvesbuy.com/cdn/square_sm/5e47d998-6995-4906-9951-05c5793a5870.webp",
  180:"https://cdn-images.yvesbuy.com/cdn/square_sm/8fc3bc43-7731-4030-b877-7cbe7ae24ff5.webp",
  181:"https://cdn-images.yvesbuy.com/cdn/square_sm/b0cb2a0d-cd2c-441d-9bfd-c0d60e80cf5b.webp",
  182:"https://cdn-images.yvesbuy.com/cdn/square_sm/dedc8b45-cc1d-4c5b-9024-95fbf6d088d4.webp",
  183:"https://cdn-images.yvesbuy.com/cdn/square_sm/68915adc-a1d0-4f22-8436-aee6e5c145b0.webp",
  184:"https://cdn-images.yvesbuy.com/cdn/square_sm/9f6ebbe2-d4a9-43cf-9e06-363e8e69c484.webp",
  185:"https://cdn-images.yvesbuy.com/cdn/square_sm/0435e970-6997-4986-b970-a8da2a90e650.webp",
  186:"https://cdn-images.yvesbuy.com/cdn/square_sm/2879565b-bcbe-4bd1-9ee3-5508ebc7276d.webp",
  187:"https://cdn-images.yvesbuy.com/cdn/square_sm/e9bcca4c-0cae-432f-a430-e4377d20b06a.webp",
  188:"https://cdn-images.yvesbuy.com/cdn/square_sm/1adf2468-6c8e-4cd1-be79-59cedd6666c5.webp",
  189:"https://cdn-images.yvesbuy.com/cdn/square_sm/083a4934-bf63-41cf-98a1-6a0dabd72cfd.webp",
  190:"https://cdn-images.yvesbuy.com/cdn/square_sm/fba8d8f9-5de8-4591-ac5f-c766781f0c8a.webp",
  191:"https://cdn-images.yvesbuy.com/cdn/square_sm/43d741a4-ba4b-4780-bdb8-8e00348b7e87.webp",
  192:"https://cdn-images.yvesbuy.com/cdn/square_sm/5fd89047-ced0-448a-bd57-a06d6551c814.webp",
  193:"https://cdn-images.yvesbuy.com/cdn/square_sm/89c0d624-3cd7-4326-9d07-b2b6db62e370.webp",
  194:"https://cdn-images.yvesbuy.com/cdn/square_sm/e9752c37-dcde-4e2c-b0f5-8c0090500e7b.webp",
  195:"https://cdn-images.yvesbuy.com/cdn/square_sm/f54a2f7f-2778-4e45-8dd3-fa2423859dde.webp",
  196:"https://cdn-images.yvesbuy.com/cdn/square_sm/becdaaf8-8d3f-4e46-97b0-1d4765392aa8.webp",
  197:"https://cdn-images.yvesbuy.com/cdn/square_sm/eef084c5-52f0-4ab3-a49d-f46829a21e71.webp",
  198:"https://cdn-images.yvesbuy.com/cdn/square_sm/28772508-7c58-4aa5-a860-5fd2903e1bf0.webp",
  199:"https://cdn-images.yvesbuy.com/cdn/square_sm/9a651e73-1699-414a-8cf0-e049d9ac33ac.webp",
  200:"https://cdn-images.yvesbuy.com/cdn/square_sm/26be5582-5b60-4d65-a701-19d1a78904f7.webp",
  201:"https://cdn-images.yvesbuy.com/cdn/square_sm/1df5ae29-c177-43f5-bead-20206c19224a.webp",
  202:"https://cdn-images.yvesbuy.com/cdn/square_sm/d12125a6-2861-46dc-bf82-7a078ab2a4a5.webp",
  203:"https://cdn-images.yvesbuy.com/cdn/square_sm/e44a653c-4538-4f4d-a6e5-4d28fd05c1d3.webp",
  204:"https://cdn-images.yvesbuy.com/cdn/square_sm/91308995-ccba-4d29-9095-39daabe7c2e5.webp",
  205:"https://cdn-images.yvesbuy.com/cdn/square_sm/c84ef28e-9f89-4b2a-b6a8-c3c88c606cbd.webp",
  206:"https://cdn-images.yvesbuy.com/cdn/square_sm/37c9f9e9-104e-45e0-8bb4-8adf2e5e0f90.webp",
  207:"https://cdn-images.yvesbuy.com/cdn/square_sm/5592bfcb-3c3f-4800-8062-c052e580fe34.webp",
  208:"https://cdn-images.yvesbuy.com/cdn/square_sm/9f6d2992-6af6-4929-9fe3-0bb2dc2dc84a.webp",
  209:"https://cdn-images.yvesbuy.com/cdn/square_sm/85ff61a1-c3a7-4458-b755-12cba5b4148c.webp",
  210:"https://cdn-images.yvesbuy.com/cdn/square_sm/d4ac3666-a465-4472-9f57-830669e2fa01.webp",
  211:"https://cdn-images.yvesbuy.com/cdn/square_sm/29683c54-025e-42ba-b0fb-455656d5cd38.webp",
  212:"https://cdn-images.yvesbuy.com/cdn/square_sm/bc41f1a4-7b96-454e-a722-98fdb847bf35.webp",
  213:"https://cdn-images.yvesbuy.com/cdn/square_sm/ec32ffa3-a180-4291-bd51-19c92fcee9dc.webp",
  214:"https://cdn-images.yvesbuy.com/cdn/square_sm/a99c907e-d580-4fff-9578-8e668a7faafa.webp",
  215:"https://cdn-images.yvesbuy.com/cdn/square_sm/fd904a51-f06f-4da3-b0d3-a6d4cd30e782.webp",
  216:"https://cdn-images.yvesbuy.com/cdn/square_sm/54198183-415f-4def-b70d-350ad719c3ba.webp",
  217:"https://cdn-images.yvesbuy.com/cdn/square_sm/7b327648-aeb8-4a4d-9ae1-83cee21dcd1f.webp",
  218:"https://cdn-images.yvesbuy.com/cdn/square_sm/e29186ba-6736-4902-b100-b612fad6724e.webp",
  219:"https://cdn-images.yvesbuy.com/cdn/square_sm/bf5316d7-791c-41ec-9474-47be9943c078.webp",
  220:"https://cdn-images.yvesbuy.com/cdn/square_sm/6ebe0937-8b48-4cf3-b5aa-79b62764cb99.webp",
  221:"https://cdn-images.yvesbuy.com/cdn/square_sm/6ff6e845-fcd0-4a00-b6f4-5af7eb4912f2.webp",
  222:"https://cdn-images.yvesbuy.com/cdn/square_sm/32ffca21-a6c3-4675-9cb0-c4c31f159d2d.webp",
  223:"https://cdn-images.yvesbuy.com/cdn/square_sm/51d20605-8974-4724-ae1d-aa033240386d.webp",
  224:"https://cdn-images.yvesbuy.com/cdn/square_sm/ecaaebd5-cf67-4c57-bd36-c8376857786b.webp",
  225:"https://cdn-images.yvesbuy.com/cdn/square_sm/d42a148d-97c5-4118-b18e-79ff4778c35c.webp",
  226:"https://cdn-images.yvesbuy.com/cdn/square_sm/371975da-d89e-4195-ab8d-f76905f768c7.webp",
  227:"https://cdn-images.yvesbuy.com/cdn/square_sm/cfb2bc30-edfc-4111-a112-3c31d7be3663.webp",
  228:"https://cdn-images.yvesbuy.com/cdn/square_sm/d0893972-825f-4625-9d29-8277cb110920.webp",
  229:"https://cdn-images.yvesbuy.com/cdn/square_sm/e09b7256-abc0-4943-812c-f5e45eb14f6b.webp",
  230:"https://cdn-images.yvesbuy.com/cdn/square_sm/231a4f06-4b56-49ab-9d1c-ebdd6947d255.webp",
  231:"https://cdn-images.yvesbuy.com/cdn/square_sm/f07d8f93-0dc7-4f3d-acfc-543ecbeb325d.webp",
  232:"https://cdn-images.yvesbuy.com/cdn/square_sm/f5e74ac4-2e4f-40eb-b325-bee0562aea20.webp",
  233:"https://cdn-images.yvesbuy.com/cdn/square_sm/6becc722-94b3-4404-bf96-3a2a312ac4bd.webp",
  234:"https://cdn-images.yvesbuy.com/cdn/square_sm/9f15fd3b-5e8f-461b-a888-9587de5680fa.webp",
  235:"https://cdn-images.yvesbuy.com/cdn/square_sm/49103af3-1f41-4129-8d51-effc55d718b9.webp",
  236:"https://cdn-images.yvesbuy.com/cdn/square_sm/7a643553-4549-44bc-b8d8-a038950a2391.webp",
  237:"https://cdn-images.yvesbuy.com/cdn/square_sm/5c9d57eb-840b-43a5-b4a1-fc8383ec3764.webp",
  238:"https://cdn-images.yvesbuy.com/cdn/square_sm/4c23a66b-6517-4047-b543-e26bcfb5fb16.webp",
  239:"https://cdn-images.yvesbuy.com/cdn/square_sm/1fb4b0df-663e-4c2a-b3e2-a10b29403e5d.webp",
  240:"https://cdn-images.yvesbuy.com/cdn/square_sm/40541c8b-4d3b-458a-8f59-a1cdfd7528c1.webp",
  241:"https://cdn-images.yvesbuy.com/cdn/square_sm/abe94459-a53f-4f38-8ddb-aebe35975ad0.webp",
  242:"https://cdn-images.yvesbuy.com/cdn/square_sm/102900f7-0988-41bb-bd88-18b7b407baa3.webp",
  243:"https://cdn-images.yvesbuy.com/cdn/square_sm/62d3855b-6e1d-4420-877c-835e8ca8a54f.webp",
  244:"https://cdn-images.yvesbuy.com/cdn/square_sm/69f24b28-1182-4f9c-bfa6-5fe579e68238.webp",
  245:"https://cdn-images.yvesbuy.com/cdn/square_sm/371d3400-2ac1-4e99-8408-2da3a87a9676.webp",
  246:"https://cdn-images.yvesbuy.com/cdn/square_sm/2ede16ad-de45-45c9-b4f5-4f35bba373e6.webp",
  247:"https://cdn-images.yvesbuy.com/cdn/square_sm/d8df1f63-fd7b-445e-b4b0-cea2b86af207.webp",
  248:"https://cdn-images.yvesbuy.com/cdn/square_sm/6055f476-f368-4dea-9e03-2fe54c582ea4.webp",
  249:"https://cdn-images.yvesbuy.com/cdn/square_sm/b252529e-2c93-4ad9-ad92-c144152bd6db.webp",
  250:"https://cdn-images.yvesbuy.com/cdn/square_sm/d5457e63-d2e5-46c0-a2d9-53b871a9882e.webp",
  251:"https://cdn-images.yvesbuy.com/cdn/square_sm/5208f4b0-3a4b-4308-82c6-4cec5e3d1b4e.webp",
  252:"https://cdn-images.yvesbuy.com/cdn/square_sm/d2e4eac8-2da5-44f5-be04-6964d030792b.webp",
  253:"https://cdn-images.yvesbuy.com/cdn/square_sm/36a0d59b-4b11-47df-a97f-645ad820bd38.webp",
  254:"https://cdn-images.yvesbuy.com/cdn/square_sm/2c68241f-6ffe-4ea0-aff9-52ee5ec2e4b4.webp",
  255:"https://cdn-images.yvesbuy.com/cdn/square_sm/28bc8f71-cd34-4ee3-be8d-2cb5dab2b85a.webp",
  256:"https://cdn-images.yvesbuy.com/cdn/square_sm/df5cf6d5-8aae-43f1-b31d-26db636b16d5.webp",
  257:"https://cdn-images.yvesbuy.com/cdn/square_sm/eaf15379-5dad-43b0-aac8-cd2a5c024f62.webp",
  258:"https://cdn-images.yvesbuy.com/cdn/square_sm/3fcdf24b-ffe1-47d4-b873-7cdbcbe44186.webp",
};

// ─────────────────────────────────────────────────────────────
//  SHOES ONLY
// ─────────────────────────────────────────────────────────────
const ALL_ITEMS = [
  {id:1,name:"Balenciaga Runner LED",brand:"Balenciaga",cat:"Shoes",price:68,item:"7748664353"},
  {id:2,name:"Jordan 4s",brand:"Jordan",cat:"Shoes",price:49,item:"7740347933"},
  {id:3,name:"Airmax 95s",brand:"Nike",cat:"Shoes",price:39,item:"7739959091"},
  {id:4,name:"OFF-WHITE Be Right Back",brand:"Off-White",cat:"Shoes",price:76,item:"7740290243"},
  {id:5,name:"Jordan 4s R1 Batch",brand:"Jordan",cat:"Shoes",price:53,item:"7743363826"},
  {id:6,name:"Salomon XT-6",brand:"Salomon",cat:"Shoes",price:68,item:"7743318012"},
  {id:7,name:"Chanel Runners",brand:"Chanel",cat:"Shoes",price:82,item:"7740355923"},
  {id:8,name:"Balenciaga Tracks",brand:"Balenciaga",cat:"Shoes",price:65,item:"7743359846"},
  {id:9,name:"Bottega Veneta Sneakers",brand:"Bottega Veneta",cat:"Shoes",price:62,item:"7743292338"},
  {id:10,name:"Air Max Plus",brand:"Nike",cat:"Shoes",price:38,item:"7743375786"},
  {id:11,name:"Balenciaga Runner",brand:"Balenciaga",cat:"Shoes",price:68,item:"7740371839"},
  {id:12,name:"Air Force 1s",brand:"Nike",cat:"Shoes",price:17,item:"7743322012"},
  {id:13,name:"LV Trainer",brand:"Louis Vuitton",cat:"Shoes",price:50,item:"7743399636"},
  {id:14,name:"Balenciaga Arena",brand:"Balenciaga",cat:"Shoes",price:46,item:"7743333936"},
  {id:15,name:"New Balance NB 2002R",brand:"New Balance",cat:"Shoes",price:38,item:"7743302168"},
  {id:16,name:"Salomon XT-MM-6",brand:"Salomon",cat:"Shoes",price:56,item:"7743304132"},
  {id:17,name:"Jordan 1 Sneakers",brand:"Jordan",cat:"Shoes",price:53,item:"7743375770"},
  {id:18,name:"LV Runner Tatic",brand:"Louis Vuitton",cat:"Shoes",price:75,item:"7743341924"},
  {id:19,name:"Salomon XT-6 Sneakers",brand:"Salomon",cat:"Shoes",price:68,item:"7740385761"},
  {id:20,name:"UGGs",brand:"UGG",cat:"Shoes",price:48,item:"7743341920"},
  {id:21,name:"Bottega Veneta Sneakers v2",brand:"Bottega Veneta",cat:"Shoes",price:51,item:"7740300267"},
  {id:22,name:"LV Skate",brand:"Louis Vuitton",cat:"Shoes",price:70,item:"7740316141"},
  {id:23,name:"Vapormax Plus",brand:"Nike",cat:"Shoes",price:37,item:"7743027058"},
  {id:24,name:"Yeezy 700 V2",brand:"Adidas",cat:"Shoes",price:51,item:"7740379759"},
  {id:25,name:"LV Trainers",brand:"Louis Vuitton",cat:"Shoes",price:50,item:"7743339932"},
  {id:26,name:"MM6 x Salomon",brand:"Maison Margiela",cat:"Shoes",price:55,item:"7743296264"},
  {id:27,name:"ASICS Gel-Kayano 14",brand:"ASICS",cat:"Shoes",price:49,item:"7740399839"},
  {id:28,name:"Dior B23s",brand:"Dior",cat:"Shoes",price:74,item:"7740298181"},
  {id:29,name:"Jordan 1 Low",brand:"Jordan",cat:"Shoes",price:37,item:"7740302419"},
  {id:30,name:"Jordan 5s",brand:"Jordan",cat:"Shoes",price:76,item:"7743365908"},
  {id:31,name:"Jordan 4s (Alt)",brand:"Jordan",cat:"Shoes",price:41,item:"7743387794"},
  {id:32,name:"Jordan 11s",brand:"Jordan",cat:"Shoes",price:58,item:"7743349908"},
  {id:33,name:"Jordan 12s",brand:"Jordan",cat:"Shoes",price:38,item:"7743363886"},
  {id:34,name:"Sabrina 2s",brand:"Nike",cat:"Shoes",price:48,item:"7743329992"},
  {id:35,name:"Dunks",brand:"Nike",cat:"Shoes",price:40,item:"7743381838"},
  {id:36,name:"Dunk SB",brand:"Nike",cat:"Shoes",price:48,item:"7740276711"},
  {id:37,name:"Air Max 97",brand:"Nike",cat:"Shoes",price:49,item:"7743389790"},
  {id:38,name:"Air Force 1 Collab",brand:"Nike",cat:"Shoes",price:46,item:"7743326040"},
  {id:39,name:"Dior B30",brand:"Dior",cat:"Shoes",price:49,item:"7742969172"},
  {id:40,name:"Air Force 1s Budget",brand:"Nike",cat:"Shoes",price:14,item:"7743361892"},
  {id:41,name:"Nocta x Air Force 1",brand:"Nike",cat:"Shoes",price:34,item:"7743318054"},
  {id:42,name:"Travis Scott x Air Force",brand:"Nike",cat:"Shoes",price:46,item:"7743395762"},
  {id:43,name:"LV x Air Force 1",brand:"Louis Vuitton",cat:"Shoes",price:52,item:"7743276388"},
  {id:44,name:"Maison Mihara Yasuhiro Skel-Top Low",brand:"Maison Mihara",cat:"Shoes",price:40,item:"7743346434"},
  {id:45,name:"Off-White x Air Force 1",brand:"Off-White",cat:"Shoes",price:40,item:"7740350003"},
  {id:46,name:"Tiffany x Air Force 1",brand:"Nike",cat:"Shoes",price:32,item:"7743286588"},
  {id:47,name:"Kobe 4s",brand:"Nike",cat:"Shoes",price:52,item:"7743312610"},
  {id:48,name:"Kobe 5s",brand:"Nike",cat:"Shoes",price:52,item:"7743282640"},
  {id:49,name:"Kobe 6s",brand:"Nike",cat:"Shoes",price:52,item:"7743350416"},
  {id:50,name:"Off-White x Dunks",brand:"Off-White",cat:"Shoes",price:36,item:"7740306693"},
  {id:51,name:"Kobe 6s Alt",brand:"Nike",cat:"Shoes",price:60,item:"7740310703"},
  {id:52,name:"Slippers (Multi Styles)",brand:"Various",cat:"Shoes",price:12,item:"7743284868"},
  {id:53,name:"Slides",brand:"Various",cat:"Shoes",price:10,item:"7740374333"},
  {id:54,name:"Air Max Uptempo",brand:"Nike",cat:"Shoes",price:47,item:"7740410179"},
  {id:55,name:"Off-White Air Max",brand:"Off-White",cat:"Shoes",price:63,item:"7743374230"},
  {id:56,name:"Off-White Presto",brand:"Off-White",cat:"Shoes",price:63,item:"7743326438"},
  {id:57,name:"Hermes Bounce",brand:"Hermès",cat:"Shoes",price:59,item:"7743308368"},
  {id:58,name:"LV Buttersoft",brand:"Louis Vuitton",cat:"Shoes",price:46,item:"7743338362"},
  {id:59,name:"Adidas Sambas",brand:"Adidas",cat:"Shoes",price:20,item:"7742969392"},
  {id:60,name:"Travis Scott x Jordan",brand:"Jordan",cat:"Shoes",price:43,item:"7743316576"},
  {id:61,name:"Adidas Gazelle",brand:"Adidas",cat:"Shoes",price:26,item:"7740382283"},
  {id:62,name:"Air Jordan 1",brand:"Jordan",cat:"Shoes",price:43,item:"7740358431"},
  {id:63,name:"Balenciaga Paris Fur Slippers",brand:"Balenciaga",cat:"Shoes",price:23,item:"7743396128"},
  {id:64,name:"Yeezy Slides",brand:"Adidas",cat:"Shoes",price:20,item:"7740015403"},
  {id:65,name:"Yeezy Form Runners",brand:"Adidas",cat:"Shoes",price:21,item:"7743286554"},
  {id:66,name:"Bape Crocs",brand:"Bape",cat:"Shoes",price:24,item:"7743364300"},
  {id:67,name:"Miu Miu x New Balance 530",brand:"New Balance",cat:"Shoes",price:58,item:"7740312569"},
  {id:68,name:"New Balance 550",brand:"New Balance",cat:"Shoes",price:46,item:"7743280594"},
  {id:69,name:"New Balance 1906R",brand:"New Balance",cat:"Shoes",price:43,item:"7743316514"},
  {id:70,name:"New Balance 2002R",brand:"New Balance",cat:"Shoes",price:41,item:"7740350391"},
  {id:71,name:"New Balance 9060",brand:"New Balance",cat:"Shoes",price:52,item:"7743276700"},
  {id:72,name:"New Balance 990 V3",brand:"New Balance",cat:"Shoes",price:43,item:"7743380222"},
  {id:73,name:"Balenciaga Hamptons",brand:"Balenciaga",cat:"Shoes",price:91,item:"7740304645"},
  {id:74,name:"Balenciaga Triple S",brand:"Balenciaga",cat:"Shoes",price:29,item:"7740298453"},
  {id:75,name:"Balenciaga 3XL (VG Batch)",brand:"Balenciaga",cat:"Shoes",price:67,item:"7739983327"},
  {id:76,name:"Balenciaga 3XL",brand:"Balenciaga",cat:"Shoes",price:59,item:"7740374243"},
  {id:77,name:"Balenciaga Track 2",brand:"Balenciaga",cat:"Shoes",price:65,item:"7743390156"},
  {id:78,name:"Balenciaga Paris Low/High",brand:"Balenciaga",cat:"Shoes",price:29,item:"7743282554"},
  {id:79,name:"Balenciaga Cargo",brand:"Balenciaga",cat:"Shoes",price:73,item:"7743358212"},
  {id:80,name:"Balenciaga 6XL",brand:"Balenciaga",cat:"Shoes",price:65,item:"7740384141"},
  {id:81,name:"Balenciaga 10XL",brand:"Balenciaga",cat:"Shoes",price:51,item:"7740402037"},
  {id:82,name:"Balenciaga Circuit",brand:"Balenciaga",cat:"Shoes",price:76,item:"7743302504"},
  {id:83,name:"Balenciaga Stapler",brand:"Balenciaga",cat:"Shoes",price:71,item:"7740280897"},
  {id:84,name:"Balenciaga Strike Boot",brand:"Balenciaga",cat:"Shoes",price:83,item:"7740147277"},
  {id:85,name:"Balenciaga Paris Sneaker",brand:"Balenciaga",cat:"Shoes",price:51,item:"7743274846"},
  {id:86,name:"Balenciaga Speed",brand:"Balenciaga",cat:"Shoes",price:51,item:"7740304597"},
  {id:87,name:"Balenciaga 3XL Low",brand:"Balenciaga",cat:"Shoes",price:65,item:"7743366182"},
  {id:88,name:"Balenciaga 3XL High",brand:"Balenciaga",cat:"Shoes",price:85,item:"7740312491"},
  {id:89,name:"Balenciaga 3XL Sneaker",brand:"Balenciaga",cat:"Shoes",price:45,item:"7742867256"},
  {id:90,name:"Balenciaga Basketball",brand:"Balenciaga",cat:"Shoes",price:80,item:"7740376163"},
  {id:91,name:"Balenciaga Slides",brand:"Balenciaga",cat:"Shoes",price:16,item:"7740306535"},
  {id:92,name:"Balenciaga Speed Runner",brand:"Balenciaga",cat:"Shoes",price:43,item:"7743350250"},
  {id:93,name:"Balenciaga Hike",brand:"Balenciaga",cat:"Shoes",price:107,item:"7740310531"},
  {id:94,name:"Balenciaga Slides v2",brand:"Balenciaga",cat:"Shoes",price:26,item:"7743278860"},
  {id:95,name:"Balenciaga X-Pander",brand:"Balenciaga",cat:"Shoes",price:94,item:"7742969326"},
  {id:96,name:"Balenciaga Strike Boots v2",brand:"Balenciaga",cat:"Shoes",price:83,item:"7740384101"},
  {id:97,name:"ASICS Gel Nimbus",brand:"ASICS",cat:"Shoes",price:48,item:"7740362191"},
  {id:98,name:"ASICS Gel-1130",brand:"ASICS",cat:"Shoes",price:49,item:"7743360178"},
  {id:99,name:"ASICS Gel-Resolution 9",brand:"ASICS",cat:"Shoes",price:48,item:"7743376092"},
  {id:100,name:"ASICS Gel-NYC",brand:"ASICS",cat:"Shoes",price:55,item:"7743391994"},
  {id:101,name:"ASICS Gel Kayano 14",brand:"ASICS",cat:"Shoes",price:48,item:"7740372161"},
  {id:102,name:"ASICS Gel Venture",brand:"ASICS",cat:"Shoes",price:34,item:"7743350200"},
  {id:103,name:"ASICS Gel-Quantum",brand:"ASICS",cat:"Shoes",price:48,item:"7743302448"},
  {id:104,name:"ASICS Gel Nimbus v2",brand:"ASICS",cat:"Shoes",price:48,item:"7740364167"},
  {id:105,name:"ASICS Sub Gel NYC",brand:"ASICS",cat:"Shoes",price:41,item:"7743280494"},
  {id:106,name:"ASICS Gel Kayano",brand:"ASICS",cat:"Shoes",price:38,item:"7743302414"},
  {id:107,name:"ASICS Gel Kayano 27",brand:"ASICS",cat:"Shoes",price:43,item:"7739877221"},
  {id:108,name:"Alexander McQueen Sneaker",brand:"Alexander McQueen",cat:"Shoes",price:57,item:"7740286577"},
  {id:109,name:"Alexander McQueen Diamond",brand:"Alexander McQueen",cat:"Shoes",price:60,item:"7740401915"},
  {id:110,name:"Alexander McQueen Tread Slick",brand:"Alexander McQueen",cat:"Shoes",price:62,item:"7740400003"},
  {id:111,name:"Bape Leather Dunk",brand:"Bape",cat:"Shoes",price:43,item:"7740015311"},
  {id:112,name:"MLB NY Sneakers",brand:"MLB",cat:"Shoes",price:37,item:"7743362100"},
  {id:113,name:"Bape STA XO",brand:"Bape",cat:"Shoes",price:41,item:"7739877205"},
  {id:114,name:"Bape x Marvel",brand:"Bape",cat:"Shoes",price:41,item:"7743304388"},
  {id:115,name:"Bape Shark",brand:"Bape",cat:"Shoes",price:41,item:"7743284634"},
  {id:116,name:"Bape x Kanye",brand:"Bape",cat:"Shoes",price:43,item:"7743328200"},
  {id:117,name:"Amiri Lows",brand:"Amiri",cat:"Shoes",price:45,item:"7743397864"},
  {id:118,name:"Rick Owens Collection",brand:"Rick Owens",cat:"Shoes",price:63,item:"7740409877"},
  {id:119,name:"Dior B33",brand:"Dior",cat:"Shoes",price:58,item:"7743316234"},
  {id:120,name:"Dior B30 Alt",brand:"Dior",cat:"Shoes",price:46,item:"7740370003"},
  {id:121,name:"Dior B57",brand:"Dior",cat:"Shoes",price:55,item:"7743280402"},
  {id:122,name:"Dior Alpha Slide",brand:"Dior",cat:"Shoes",price:45,item:"7743282386"},
  {id:123,name:"Maison Margiela Collection",brand:"Maison Margiela",cat:"Shoes",price:60,item:"7743379962"},
  {id:124,name:"Lanvin Curbs",brand:"Lanvin",cat:"Shoes",price:48,item:"7740372009"},
  {id:125,name:"Bape x Timberland",brand:"Bape",cat:"Shoes",price:79,item:"7743395866"},
  {id:126,name:"Timberland Boots",brand:"Timberland",cat:"Shoes",price:49,item:"7743314268"},
  {id:127,name:"Timberland x LV",brand:"Louis Vuitton",cat:"Shoes",price:112,item:"7740405861"},
  {id:128,name:"Yeezy 750",brand:"Adidas",cat:"Shoes",price:76,item:"7740373977"},
  {id:129,name:"UGG Collection",brand:"UGG",cat:"Shoes",price:55,item:"7740397873"},
  {id:130,name:"Birkenstock",brand:"Birkenstock",cat:"Shoes",price:37,item:"7743359984"},
  {id:131,name:"Vans Knu Skool",brand:"Vans",cat:"Shoes",price:29,item:"7740369975"},
  {id:132,name:"Christian Louboutin Lows",brand:"Christian Louboutin",cat:"Shoes",price:49,item:"7743320146"},
  {id:133,name:"Christian Louboutin Highs",brand:"Christian Louboutin",cat:"Shoes",price:62,item:"7740282719"},
  {id:134,name:"Christian Louboutin Lows v2",brand:"Christian Louboutin",cat:"Shoes",price:62,item:"7743385750"},
  {id:135,name:"Christian Louboutin Lows v3",brand:"Christian Louboutin",cat:"Shoes",price:51,item:"7743338050"},
  {id:136,name:"Chanel 25K",brand:"Chanel",cat:"Shoes",price:92,item:"7743324112"},
  {id:137,name:"Rick Owens Casual Lows",brand:"Rick Owens",cat:"Shoes",price:75,item:"7740350101"},
  {id:138,name:"Maison Margiela Tabi",brand:"Maison Margiela",cat:"Shoes",price:48,item:"7740312303"},
  {id:139,name:"Burberry Lows",brand:"Burberry",cat:"Shoes",price:65,item:"7740389923"},
  {id:140,name:"Maison Mihara Yasuhiro Low Peterson",brand:"Maison Mihara",cat:"Shoes",price:52,item:"7743349994"},
  {id:141,name:"Converse 1970s",brand:"Converse",cat:"Shoes",price:19,item:"7743397790"},
  {id:142,name:"Valentino Studded",brand:"Valentino",cat:"Shoes",price:59,item:"7740477445"},
  {id:143,name:"GGDB Golden Goose Super Star",brand:"Golden Goose",cat:"Shoes",price:50,item:"7743465386"},
  {id:144,name:"Golden Goose Sneakers",brand:"Golden Goose",cat:"Shoes",price:50,item:"7740571817"},
  {id:145,name:"Dunk x Off-White",brand:"Off-White",cat:"Shoes",price:52,item:"7740489443"},
  {id:146,name:"Dunk x Off-White v2",brand:"Off-White",cat:"Shoes",price:52,item:"7740465543"},
  {id:147,name:"Yeezy 380",brand:"Adidas",cat:"Shoes",price:52,item:"7740511285"},
  {id:148,name:"Air Max TNs",brand:"Nike",cat:"Shoes",price:35,item:"7743550508"},
  {id:149,name:"Off-White Blazer",brand:"Off-White",cat:"Shoes",price:48,item:"7740489425"},
  {id:150,name:"Birkenstocks v2",brand:"Birkenstock",cat:"Shoes",price:22,item:"7740566025"},
  {id:151,name:"JA 2",brand:"Nike",cat:"Shoes",price:28,item:"7740539259"},
  {id:152,name:"Chrome Hearts Birkenstocks",brand:"Chrome Hearts",cat:"Shoes",price:29,item:"7743537252"},
  {id:153,name:"UGG Boots (4 Colorways)",brand:"UGG",cat:"Shoes",price:43,item:"7743519362"},
  {id:154,name:"Chrome Hearts Air Forces",brand:"Chrome Hearts",cat:"Shoes",price:22,item:"7740583667"},
  {id:155,name:"Vlone Air Forces",brand:"Vlone",cat:"Shoes",price:48,item:"7743511342"},
  {id:156,name:"Kaws Air Force",brand:"Nike",cat:"Shoes",price:48,item:"7740566023"},
  {id:157,name:"Supreme Air Max",brand:"Supreme",cat:"Shoes",price:40,item:"7740420477"},
  {id:158,name:"Nike Shox TL",brand:"Nike",cat:"Shoes",price:52,item:"7740562575"},
  {id:159,name:"Nocta Hot Step",brand:"Nike",cat:"Shoes",price:46,item:"7740475355"},
  {id:160,name:"Travis Scott Air Max",brand:"Nike",cat:"Shoes",price:48,item:"7743503406"},
  {id:161,name:"Yeezy 2 NK",brand:"Adidas",cat:"Shoes",price:63,item:"7743571686"},
  {id:162,name:"Rick Owens x Doc Martens",brand:"Rick Owens",cat:"Shoes",price:37,item:"7743533200"},
  {id:163,name:"Yeezy 380 v2",brand:"Adidas",cat:"Shoes",price:65,item:"7740458411"},
  {id:164,name:"Rick Owens Taped Ramones Low",brand:"Rick Owens",cat:"Shoes",price:37,item:"7743527200"},
  {id:165,name:"CDG Sneakers",brand:"CDG",cat:"Shoes",price:30,item:"7740499443"},
  {id:166,name:"Rick Owens Taped Ramones High",brand:"Rick Owens",cat:"Shoes",price:40,item:"7743459008"},
  {id:167,name:"Rick Owens Pentagram Ramones",brand:"Rick Owens",cat:"Shoes",price:40,item:"7743550488"},
  {id:168,name:"Rick Owens Ramones High",brand:"Rick Owens",cat:"Shoes",price:40,item:"7743463470"},
  {id:169,name:"Rick Owens Abstract Ramones",brand:"Rick Owens",cat:"Shoes",price:55,item:"7740503369"},
  {id:170,name:"Rick Owens Megabumper Ramones",brand:"Rick Owens",cat:"Shoes",price:49,item:"7740567867"},
  {id:171,name:"Dior Birkenstocks",brand:"Dior",cat:"Shoes",price:63,item:"7743447020"},
  {id:172,name:"Balenciaga Strike Boot v3",brand:"Balenciaga",cat:"Shoes",price:83,item:"7740470995"},
  {id:173,name:"Balenciaga Strike Boot v4",brand:"Balenciaga",cat:"Shoes",price:83,item:"7740509341"},
  {id:174,name:"Rick Owens Ramones Low",brand:"Rick Owens",cat:"Shoes",price:41,item:"7743481482"},
  {id:175,name:"Balenciaga Leather Strike Boot",brand:"Balenciaga",cat:"Shoes",price:83,item:"7740525305"},
  {id:176,name:"Balenciaga Stomper Boots",brand:"Balenciaga",cat:"Shoes",price:101,item:"7740482993"},
  {id:177,name:"Adidas Sambas v2",brand:"Adidas",cat:"Shoes",price:28,item:"7743459004"},
  {id:178,name:"Adidas Campus",brand:"Adidas",cat:"Shoes",price:29,item:"7740477389"},
  {id:179,name:"Adidas F50",brand:"Adidas",cat:"Shoes",price:30,item:"7740547225"},
  {id:180,name:"Balenciaga Birkenstocks",brand:"Balenciaga",cat:"Shoes",price:49,item:"7740457017"},
  {id:181,name:"Yeezy Boots",brand:"Adidas",cat:"Shoes",price:100,item:"7743525208"},
  {id:182,name:"ASICS Court FF 3",brand:"ASICS",cat:"Shoes",price:41,item:"7743511312"},
  {id:183,name:"New Balance 410",brand:"New Balance",cat:"Shoes",price:40,item:"7743420496"},
  {id:184,name:"New Balance 530",brand:"New Balance",cat:"Shoes",price:40,item:"7743571656"},
  {id:185,name:"New Balance 475",brand:"New Balance",cat:"Shoes",price:51,item:"7743511302"},
  {id:186,name:"New Balance 574",brand:"New Balance",cat:"Shoes",price:35,item:"7743552546"},
  {id:187,name:"New Balance 680",brand:"New Balance",cat:"Shoes",price:41,item:"7740513361"},
  {id:188,name:"New Balance 1064",brand:"New Balance",cat:"Shoes",price:39,item:"7743386994"},
  {id:189,name:"New Balance MR740",brand:"New Balance",cat:"Shoes",price:39,item:"7740529259"},
  {id:190,name:"New Balance 840",brand:"New Balance",cat:"Shoes",price:39,item:"7740451505"},
  {id:191,name:"New Balance SC Trainer v3",brand:"New Balance",cat:"Shoes",price:39,item:"7740453569"},
  {id:192,name:"New Balance SC Trainer v5",brand:"New Balance",cat:"Shoes",price:39,item:"7743523276"},
  {id:193,name:"New Balance SC Trainer v4",brand:"New Balance",cat:"Shoes",price:53,item:"7740453567"},
  {id:194,name:"LV Buttersoft v2",brand:"Louis Vuitton",cat:"Shoes",price:46,item:"7743485332"},
  {id:195,name:"LV Sneakerina",brand:"Louis Vuitton",cat:"Shoes",price:73,item:"7743511286"},
  {id:196,name:"Balenciaga Runner (VG Batch)",brand:"Balenciaga",cat:"Shoes",price:65,item:"7740523259"},
  {id:197,name:"Louis Vuitton Trainer",brand:"Louis Vuitton",cat:"Shoes",price:55,item:"7743567716"},
  {id:198,name:"Balenciaga Hamptons Sneaker",brand:"Balenciaga",cat:"Shoes",price:94,item:"7740575711"},
  {id:199,name:"Balenciaga Boots (DG Batch)",brand:"Balenciaga",cat:"Shoes",price:95,item:"7743471456"},
  {id:200,name:"Balenciaga 3XL (VG Batch) v2",brand:"Balenciaga",cat:"Shoes",price:59,item:"7743503332"},
  {id:201,name:"Balenciaga Triple S (OK Batch)",brand:"Balenciaga",cat:"Shoes",price:51,item:"7740505305"},
  {id:202,name:"Rick Owens (DG)",brand:"Rick Owens",cat:"Shoes",price:41,item:"7740531309"},
  {id:203,name:"Rick Owens (DG) v2",brand:"Rick Owens",cat:"Shoes",price:68,item:"7743525156"},
  {id:204,name:"Rick Owens (DG) v3",brand:"Rick Owens",cat:"Shoes",price:63,item:"7743475358"},
  {id:205,name:"Rick Owens (DG) v4",brand:"Rick Owens",cat:"Shoes",price:76,item:"7740396977"},
  {id:206,name:"Rick Owens (DG) v5",brand:"Rick Owens",cat:"Shoes",price:63,item:"7740456963"},
  {id:207,name:"Nigel Sylvester x AJ1 Low",brand:"Jordan",cat:"Shoes",price:44,item:"7740440429"},
  {id:208,name:"Travis Scott x AJ1 Low",brand:"Jordan",cat:"Shoes",price:44,item:"7743469432"},
  {id:209,name:"Air Jordan 4",brand:"Jordan",cat:"Shoes",price:57,item:"7743537166"},
  {id:210,name:"Palace x Salomon XT-2",brand:"Salomon",cat:"Shoes",price:88,item:"7743493300"},
  {id:211,name:"Yeezy Slippers",brand:"Adidas",cat:"Shoes",price:15,item:"7743539096"},
  {id:212,name:"SB Dunk Low",brand:"Nike",cat:"Shoes",price:49,item:"7743537150"},
  {id:213,name:"SB Dunk Low v2",brand:"Nike",cat:"Shoes",price:43,item:"7743547024"},
  {id:214,name:"Nike Zoom Pegasus",brand:"Nike",cat:"Shoes",price:41,item:"7740437573"},
  {id:215,name:"Nike Zoom VaporFly",brand:"Nike",cat:"Shoes",price:41,item:"7740485327"},
  {id:216,name:"Kobe 7",brand:"Nike",cat:"Shoes",price:48,item:"7743497292"},
  {id:217,name:"Kobe 8",brand:"Nike",cat:"Shoes",price:48,item:"7743511246"},
  {id:218,name:"Kobe 6 (Alt)",brand:"Nike",cat:"Shoes",price:52,item:"7743533102"},
  {id:219,name:"Nike Juniper Trail 2",brand:"Nike",cat:"Shoes",price:43,item:"7740467399"},
  {id:220,name:"Air Force 1 Low",brand:"Nike",cat:"Shoes",price:31,item:"7743491310"},
  {id:221,name:"Air Force 1 Low Budget",brand:"Nike",cat:"Shoes",price:17,item:"7743469394"},
  {id:222,name:"Air Force 1 Low v3",brand:"Nike",cat:"Shoes",price:29,item:"7743511228"},
  {id:223,name:"Air Zoom Vomero 5",brand:"Nike",cat:"Shoes",price:46,item:"7743541056"},
  {id:224,name:"Nike ReactX",brand:"Nike",cat:"Shoes",price:18,item:"7740565895"},
  {id:225,name:"PEACEMINUSONE x Air Force",brand:"Nike",cat:"Shoes",price:44,item:"7740571683"},
  {id:226,name:"Nike x Off-White AF1",brand:"Off-White",cat:"Shoes",price:43,item:"7743527092"},
  {id:227,name:"Sacai x Nike Zegamadome",brand:"Nike",cat:"Shoes",price:66,item:"7743460900"},
  {id:228,name:"Air Zoom Vomero",brand:"Nike",cat:"Shoes",price:41,item:"7740556987"},
  {id:229,name:"Nike Zoom Quest 6",brand:"Nike",cat:"Shoes",price:48,item:"7740565871"},
  {id:230,name:"Air Max 95",brand:"Nike",cat:"Shoes",price:37,item:"7743505238"},
  {id:231,name:"Off-White x Nike Blazer Mid",brand:"Off-White",cat:"Shoes",price:49,item:"7740537085"},
  {id:232,name:"Nike P-6000",brand:"Nike",cat:"Shoes",price:40,item:"7740501297"},
  {id:233,name:"Wizard of Oz x SB Dunk Low",brand:"Nike",cat:"Shoes",price:49,item:"7743479284"},
  {id:234,name:"Nike Dunks",brand:"Nike",cat:"Shoes",price:49,item:"7740577623"},
  {id:235,name:"Nike SB Low",brand:"Nike",cat:"Shoes",price:46,item:"7740487271"},
  {id:236,name:"Nike Air Foamposite One",brand:"Nike",cat:"Shoes",price:48,item:"7743493230"},
  {id:237,name:"Nike V2K Runtekk",brand:"Nike",cat:"Shoes",price:46,item:"7743445454"},
  {id:238,name:"Bode x Nike Astro Grabber",brand:"Nike",cat:"Shoes",price:46,item:"7740499293"},
  {id:239,name:"SB Dunk Low v3",brand:"Nike",cat:"Shoes",price:49,item:"7744263024"},
  {id:240,name:"Air Zoom Vomero 5 v2",brand:"Nike",cat:"Shoes",price:40,item:"7744276970"},
  {id:241,name:"Nike V2K Runtekk v2",brand:"Nike",cat:"Shoes",price:46,item:"7744312662"},
  {id:242,name:"Corteiz x Air Max 95",brand:"Nike",cat:"Shoes",price:37,item:"7741359653"},
  {id:243,name:"Adidas Handball Spezial",brand:"Adidas",cat:"Shoes",price:54,item:"7744343852"},
  {id:244,name:"Adidas Originals Superstar",brand:"Adidas",cat:"Shoes",price:40,item:"7741298811"},
  {id:245,name:"Bad Bunny x Adidas Gazelle",brand:"Adidas",cat:"Shoes",price:38,item:"7741302841"},
  {id:246,name:"Adidas Original Astir",brand:"Adidas",cat:"Shoes",price:52,item:"7744253046"},
  {id:247,name:"Adidas Forum 84 Low OG",brand:"Adidas",cat:"Shoes",price:37,item:"7740829021"},
  {id:248,name:"Adidas Forum 84 Low OG v2",brand:"Adidas",cat:"Shoes",price:34,item:"7741326695"},
  {id:249,name:"Adidas Adistar Evo SL",brand:"Adidas",cat:"Shoes",price:37,item:"7741322649"},
  {id:250,name:"Wales Bonner x Samba Classic",brand:"Adidas",cat:"Shoes",price:52,item:"7741263031"},
  {id:251,name:"CLOT x Adidas Gazelle",brand:"Adidas",cat:"Shoes",price:58,item:"7741274965"},
  {id:252,name:"Wales Bonner x Samba v2",brand:"Adidas",cat:"Shoes",price:43,item:"7741237325"},
  {id:253,name:"Adidas Campus 00s",brand:"Adidas",cat:"Shoes",price:32,item:"7743832894"},
  {id:254,name:"Air Force One Syna",brand:"Nike",cat:"Shoes",price:43,item:"7749988060"},
  {id:255,name:"UGG Tiger and Dragon",brand:"UGG",cat:"Shoes",price:63,item:"7752825188"},
  {id:256,name:"CDG Shoes",brand:"CDG",cat:"Shoes",price:49,item:"7752733238"},
  {id:257,name:"Bape Crocs Shoes",brand:"Bape",cat:"Shoes",price:9,item:"7749851129"},
  {id:258,name:"Supreme x Nike TN",brand:"Supreme",cat:"Shoes",price:51,item:"7749819413"},
];

// ─────────────────────────────────────────────────────────────
//  GLOBAL CSS
// ─────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
  body { background: #06060d; color: #ededf0; }
  ::-webkit-scrollbar { width: 4px; height: 4px; background: transparent; }
  ::-webkit-scrollbar-thumb { background: #1e1e32; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #2e2e4e; }
  input, select, button { font-family: 'Space Grotesk', sans-serif; }
  a { color: inherit; }

  @keyframes tickerScroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .card-enter { animation: fadeUp 0.28s ease both; }

  .img-skeleton {
    background: linear-gradient(90deg, #0e0e1e 25%, #181830 50%, #0e0e1e 75%);
    background-size: 200% 100%;
    animation: shimmer 1.6s infinite;
  }

  /* Mobile: 2-column grid */
  @media (max-width: 640px) {
    .product-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 10px !important;
    }
    .product-grid-list {
      gap: 8px !important;
    }
  }
  /* Tablet: 3-column */
  @media (min-width: 641px) and (max-width: 1023px) {
    .product-grid {
      grid-template-columns: repeat(3, 1fr) !important;
    }
  }

  /* Desktop sidebar visible, mobile hidden */
  @media (max-width: 1023px) {
    .desktop-sidebar { display: none !important; }
    .mobile-filter-btn { display: flex !important; }
  }
  @media (min-width: 1024px) {
    .desktop-sidebar { display: flex !important; }
    .mobile-filter-btn { display: none !important; }
  }
`;

// ─────────────────────────────────────────────────────────────
//  PRODUCT CARD
// ─────────────────────────────────────────────────────────────
function ProductCard({ item, viewMode }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const imgSrc = IMGS[item.id] || null;
  const accent = bc(item.brand);
  const isGrid = viewMode === "grid";
  const isLux = item.price >= 80;
  const isBudget = item.price <= 20;

  if (!isGrid) {
    return (
      <a
        href={makeLink(item.item)}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          background: hovered ? T.surfaceHover : T.surface,
          border: `1px solid ${hovered ? accent + "40" : T.border}`,
          borderRadius: 12,
          padding: "10px 16px 10px 12px",
          textDecoration: "none",
          transition: "all 0.2s ease",
          cursor: "pointer",
        }}
      >
        <div style={{
          width: 62, height: 62, flexShrink: 0,
          borderRadius: 10, overflow: "hidden",
          background: "#080814",
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative",
        }}>
          {!loaded && !error && <div className="img-skeleton" style={{ position: "absolute", inset: 0, borderRadius: 10 }} />}
          {imgSrc && !error && (
            <img
              src={imgSrc} alt={item.name}
              onLoad={() => setLoaded(true)} onError={() => setError(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: loaded ? 1 : 0, transition: "opacity 0.3s" }}
            />
          )}
          {(!imgSrc || error) && <span style={{ fontSize: 9, color: T.muted, fontFamily: "'Space Mono',monospace", textAlign: "center", padding: 4 }}>{item.brand.slice(0, 6)}</span>}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, color: T.muted, fontFamily: "'Space Mono',monospace", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{item.brand}</div>
          <div style={{ fontSize: 13, color: T.text, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 14, color: T.price, fontWeight: 700 }}>${item.price}</span>
          <span style={{
            background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`,
            color: "#000", fontSize: 10,
            fontFamily: "'Space Mono',monospace", fontWeight: 700,
            padding: "5px 14px", borderRadius: 20, letterSpacing: "0.06em",
          }}>BUY →</span>
        </div>
      </a>
    );
  }

  return (
    <div className="card-enter" style={{ position: "relative" }}>
      <a
        href={makeLink(item.item)}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex", flexDirection: "column",
          borderRadius: 16, overflow: "hidden",
          background: T.surface, textDecoration: "none",
          border: `1px solid ${hovered ? accent + "50" : T.border}`,
          transform: hovered ? "translateY(-4px)" : "none",
          boxShadow: hovered
            ? `0 20px 48px rgba(0,0,0,0.7), 0 0 0 1px ${accent}25`
            : "0 2px 12px rgba(0,0,0,0.3)",
          transition: "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", paddingBottom: "100%", background: "#07070f", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {!loaded && !error && imgSrc && (
              <div className="img-skeleton" style={{ position: "absolute", inset: 0 }} />
            )}
            {imgSrc && !error ? (
              <img
                src={imgSrc} alt={item.name}
                onLoad={() => setLoaded(true)} onError={() => setError(true)}
                style={{
                  width: "100%", height: "100%", objectFit: "cover", objectPosition: "center",
                  opacity: loaded ? 1 : 0,
                  transition: "opacity 0.3s ease, transform 0.4s ease",
                  transform: hovered ? "scale(1.06)" : "scale(1)",
                }}
              />
            ) : null}
            {(!imgSrc || error) && (
              <span style={{ fontSize: 11, color: T.dim, fontFamily: "'Space Mono',monospace", textAlign: "center", padding: 10 }}>{item.brand}</span>
            )}
          </div>

          {/* Badges */}
          {(isLux || isBudget) && (
            <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 4, zIndex: 2 }}>
              {isLux && (
                <span style={{
                  background: "rgba(0,0,0,0.8)", color: T.lux, fontSize: 8,
                  fontFamily: "'Space Mono',monospace", fontWeight: 700,
                  padding: "3px 8px", borderRadius: 4, letterSpacing: "0.12em",
                  backdropFilter: "blur(8px)", border: `1px solid ${T.lux}50`,
                  textTransform: "uppercase",
                }}>LUX</span>
              )}
              {isBudget && (
                <span style={{
                  background: "rgba(0,0,0,0.8)", color: T.budget, fontSize: 8,
                  fontFamily: "'Space Mono',monospace", fontWeight: 700,
                  padding: "3px 8px", borderRadius: 4, letterSpacing: "0.12em",
                  backdropFilter: "blur(8px)", border: `1px solid ${T.budget}50`,
                  textTransform: "uppercase",
                }}>DEAL</span>
              )}
            </div>
          )}

          {/* Brand color bar on hover */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, ${accent}, transparent)`,
            opacity: hovered ? 1 : 0, transition: "opacity 0.25s ease",
          }} />
        </div>

        {/* Info */}
        <div style={{ padding: "12px 14px 14px", flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ fontSize: 9, color: T.muted, fontFamily: "'Space Mono',monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>{item.brand}</div>
          <div style={{ fontSize: 12, color: T.text, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, lineHeight: 1.4, flex: 1 }}>{item.name}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 14, color: T.price, fontWeight: 700 }}>${item.price}</span>
            <span style={{
              background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`,
              color: "#000", fontSize: 9,
              fontFamily: "'Space Mono',monospace", fontWeight: 700,
              padding: "4px 12px", borderRadius: 20, letterSpacing: "0.07em",
            }}>BUY →</span>
          </div>
        </div>
      </a>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  SIDEBAR
// ─────────────────────────────────────────────────────────────
function Sidebar({ selectedBrands, toggleBrand, minPrice, setMinPrice, maxPrice, setMaxPrice, brandList, onClose, isMobile }) {
  const [brandsOpen, setBrandsOpen] = useState(true);
  const [brandSearch, setBrandSearch] = useState("");

  const filteredBrands = brandList.filter(b =>
    b.brand.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const sidebarStyle = {
    width: isMobile ? "100%" : 240,
    minWidth: isMobile ? undefined : 240,
    flexShrink: 0,
    background: T.surface,
    borderRight: `1px solid ${T.border}`,
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
    padding: "28px 0 40px",
    ...(isMobile ? { height: "100vh" } : { position: "sticky", top: 0, height: "100vh" }),
  };

  return (
    <div style={sidebarStyle}>
      {isMobile && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 20px 20px", marginBottom: 4, borderBottom: `1px solid ${T.border}`,
        }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: T.muted, letterSpacing: "0.12em", textTransform: "uppercase" }}>Filters</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: T.muted, display: "flex", alignItems: "center", justifyContent: "center", padding: 4 }}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* BRAND FILTER */}
      <div style={{ padding: "0 16px 24px", borderBottom: `1px solid ${T.border}` }}>
        <button
          onClick={() => setBrandsOpen(o => !o)}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", background: "none", border: "none", cursor: "pointer",
            marginBottom: brandsOpen ? 12 : 0, padding: "0 4px",
          }}
        >
          <span style={{ fontSize: 10, color: T.muted, fontFamily: "'Space Mono',monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>Brand</span>
          {brandsOpen ? <ChevronUp size={13} color={T.muted} /> : <ChevronDown size={13} color={T.muted} />}
        </button>

        {brandsOpen && (
          <>
            {selectedBrands.size > 0 && (
              <button
                onClick={() => { selectedBrands.forEach(b => toggleBrand(b)); }}
                style={{
                  background: "none", border: `1px solid ${T.border}`, borderRadius: 8,
                  padding: "5px 10px", cursor: "pointer", marginBottom: 8, width: "100%",
                  fontSize: 11, fontFamily: "'Space Mono',monospace", color: T.muted,
                  transition: "border-color 0.2s",
                }}
              >
                Clear brands ({selectedBrands.size})
              </button>
            )}
            <input
              value={brandSearch}
              onChange={e => setBrandSearch(e.target.value)}
              placeholder="Search brands..."
              style={{
                width: "100%", background: "#090916",
                border: `1px solid ${T.border}`, borderRadius: 8,
                padding: "7px 10px", color: T.text, fontSize: 12,
                fontFamily: "'Space Grotesk',sans-serif", outline: "none", marginBottom: 8,
              }}
            />
            <div style={{ maxHeight: 240, overflowY: "auto" }}>
              {filteredBrands.map(({ brand, count }) => {
                const isSelected = selectedBrands.has(brand);
                const color = bc(brand);
                return (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      width: "100%", padding: "7px 10px", borderRadius: 8, marginBottom: 1,
                      background: isSelected ? `${color}12` : "none",
                      border: `1px solid ${isSelected ? color + "45" : "transparent"}`,
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: isSelected ? color : T.dim, flexShrink: 0, transition: "background 0.15s" }} />
                      <span style={{ fontSize: 12, fontFamily: "'Space Grotesk',sans-serif", color: isSelected ? T.text : T.textSub }}>{brand}</span>
                    </div>
                    <span style={{ fontSize: 10, fontFamily: "'Space Mono',monospace", color: T.muted }}>{count}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* PRICE RANGE */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontSize: 10, color: T.muted, fontFamily: "'Space Mono',monospace", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14, padding: "0 4px" }}>
          Price Range
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {[["MIN", minPrice, v => setMinPrice(Math.min(v, maxPrice))], ["MAX", maxPrice, v => setMaxPrice(Math.max(v, minPrice))]].map(([label, val, setter]) => (
            <div key={label} style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: T.muted, marginBottom: 4, fontFamily: "'Space Mono',monospace", letterSpacing: "0.1em" }}>{label}</div>
              <input
                type="number" value={val} min={0} max={500}
                onChange={e => setter(+e.target.value)}
                style={{
                  width: "100%", background: "#090916",
                  border: `1px solid ${T.border}`, borderRadius: 8,
                  padding: "6px 10px", color: T.text, fontSize: 12,
                  fontFamily: "'Space Mono',monospace", outline: "none",
                }}
              />
            </div>
          ))}
        </div>
        <input
          type="range" min={0} max={500} value={maxPrice}
          onChange={e => setMaxPrice(+e.target.value)}
          style={{ width: "100%", accentColor: T.accent, cursor: "pointer" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ fontSize: 10, color: T.muted, fontFamily: "'Space Mono',monospace" }}>${minPrice}</span>
          <span style={{ fontSize: 10, color: T.accent, fontFamily: "'Space Mono',monospace" }}>${maxPrice}</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  MAIN APP
// ─────────────────────────────────────────────────────────────
export default function App() {
  const [selectedBrands, setSelectedBrands] = useState(new Set());
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const debounceRef = useRef(null);

  // Debounce search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 260);
  }, [search]);

  // Reset page on filter changes
  useEffect(() => { setCurrentPage(1); }, [selectedBrands, sortBy, maxPrice, minPrice]);

  // Back-to-top
  useEffect(() => {
    const handler = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const toggleBrand = useCallback((brand) => {
    setSelectedBrands(prev => {
      const next = new Set(prev);
      next.has(brand) ? next.delete(brand) : next.add(brand);
      return next;
    });
    setCurrentPage(1);
  }, []);

  // Filtering — shoes only
  const filtered = useMemo(() => {
    return ALL_ITEMS.filter(item => {
      if (selectedBrands.size > 0 && !selectedBrands.has(item.brand)) return false;
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        if (!item.name.toLowerCase().includes(q) && !item.brand.toLowerCase().includes(q)) return false;
      }
      if (item.price > maxPrice || item.price < minPrice) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "new") return b.id - a.id;
      if (sortBy === "budget") return a.price - b.price;
      return a.id - b.id;
    });
  }, [selectedBrands, debouncedSearch, sortBy, maxPrice, minPrice]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const pagedItems = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const brandList = useMemo(() => {
    const m = {};
    ALL_ITEMS.forEach(i => { if (i.brand !== "Various") m[i.brand] = (m[i.brand] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([brand, count]) => ({ brand, count }));
  }, []);

  const tickerContent = "258+ ACCURATE FIND → SPECIALLY SHOES AND EXTRA VERIFIED ITEMS  •  SIGN UP NOW FOR DISCOUNTS  •  NEW DROPS WEEKLY  •  258+ ACCURATE FIND → SPECIALLY SHOES AND EXTRA VERIFIED ITEMS  •  SIGN UP NOW FOR DISCOUNTS  •  NEW DROPS WEEKLY  •  ";

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'Space Grotesk',sans-serif", color: T.text }}>
      <style>{GLOBAL_CSS}</style>

      {/* ── TICKER BANNER ── */}
      <div style={{
        background: `linear-gradient(90deg, ${T.accent}, ${T.accent2})`,
        overflow: "hidden", height: 34,
        display: "flex", alignItems: "center",
      }}>
        <div style={{ display: "flex", animation: "tickerScroll 30s linear infinite", whiteSpace: "nowrap" }}>
          {[1, 2].map(n => (
            <a
              key={n}
              href={INVITE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none", color: "#000",
                fontSize: 11, fontFamily: "'Space Mono',monospace",
                fontWeight: 700, letterSpacing: "0.06em", paddingRight: 40,
              }}
            >
              {tickerContent}
            </a>
          ))}
        </div>
      </div>

      {/* ── HEADER ── */}
      <header style={{
        background: `${T.surface}f0`,
        borderBottom: `1px solid ${T.border}`,
        position: "sticky", top: 0, zIndex: 100,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}>
        <div style={{
          maxWidth: 1520, margin: "0 auto", padding: "0 20px",
          display: "flex", alignItems: "center", gap: 16, height: 58,
        }}>

          {/* Mobile filter btn */}
          <button
            className="mobile-filter-btn"
            onClick={() => setSidebarOpen(true)}
            style={{
              background: "none", border: `1px solid ${T.border}`,
              borderRadius: 8, padding: "6px 12px", cursor: "pointer",
              display: "none", alignItems: "center", gap: 6,
              color: T.textSub, flexShrink: 0, transition: "border-color 0.2s",
            }}
          >
            <SlidersHorizontal size={15} />
            <span style={{ fontSize: 11, fontFamily: "'Space Mono',monospace", letterSpacing: "0.06em" }}>Filters</span>
          </button>

          {/* Logo */}
          <a href={INVITE_LINK} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
              <span style={{ fontFamily: "'Space Mono',monospace", fontWeight: 700, fontSize: 17, color: T.text, letterSpacing: "-0.02em" }}>lolo</span>
              <span style={{ fontFamily: "'Space Mono',monospace", fontWeight: 700, fontSize: 17, color: T.accent, letterSpacing: "-0.02em" }}>buy</span>
              <span style={{ fontFamily: "'Space Mono',monospace", fontWeight: 400, fontSize: 10, color: T.muted, letterSpacing: "0.06em", marginLeft: 5 }}>.SPREAD</span>
            </div>
          </a>

          {/* Search */}
          <div style={{ flex: 1, position: "relative", maxWidth: 460 }}>
            <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: T.muted, pointerEvents: "none" }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search brand or model…"
              style={{
                width: "100%", background: "#0a0a18",
                border: `1px solid ${T.border}`, borderRadius: 24,
                padding: "8px 36px 8px 34px", color: T.text, fontSize: 13,
                outline: "none", transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={e => { e.target.style.borderColor = T.accent + "55"; e.target.style.boxShadow = `0 0 0 3px ${T.accent}10`; }}
              onBlur={e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer", color: T.muted,
                  display: "flex", padding: 2,
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Sign Up CTA */}
          <a
            href={INVITE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`,
              color: "#000", padding: "8px 20px", borderRadius: 24,
              textDecoration: "none", fontWeight: 700, fontSize: 12,
              letterSpacing: "0.04em", whiteSpace: "nowrap", flexShrink: 0,
              fontFamily: "'Space Grotesk',sans-serif",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { e.target.style.opacity = "0.88"; e.target.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.target.style.opacity = "1"; e.target.style.transform = "none"; }}
          >
            Sign Up
          </a>
        </div>
      </header>

      {/* ── LAYOUT ── */}
      <div style={{ display: "flex", maxWidth: 1520, margin: "0 auto" }}>

        {/* DESKTOP SIDEBAR */}
        <div className="desktop-sidebar" style={{ display: "none" }}>
          <Sidebar
            selectedBrands={selectedBrands} toggleBrand={toggleBrand}
            minPrice={minPrice} setMinPrice={setMinPrice}
            maxPrice={maxPrice} setMaxPrice={setMaxPrice}
            brandList={brandList} onClose={() => { }} isMobile={false}
          />
        </div>

        {/* MOBILE SIDEBAR OVERLAY */}
        {sidebarOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex" }}>
            <div style={{ flex: 1, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={() => setSidebarOpen(false)} />
            <div style={{ width: 300, maxWidth: "88vw", overflowY: "auto" }}>
              <Sidebar
                selectedBrands={selectedBrands} toggleBrand={toggleBrand}
                minPrice={minPrice} setMinPrice={setMinPrice}
                maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                brandList={brandList} onClose={() => setSidebarOpen(false)} isMobile={true}
              />
            </div>
          </div>
        )}

        {/* MAIN CONTENT */}
        <main style={{ flex: 1, minWidth: 0, padding: "24px 20px 80px" }}>

          {/* TOOLBAR */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, color: T.muted, fontFamily: "'Space Mono',monospace", flex: 1, minWidth: 120 }}>
              <span style={{ color: T.text, fontWeight: 700 }}>{filtered.length}</span>
              <span> shoes</span>
              {selectedBrands.size > 0 && (
                <span> · <span style={{ color: T.accent }}>{selectedBrands.size} brand{selectedBrands.size > 1 ? "s" : ""}</span></span>
              )}
            </span>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                background: T.surfaceAlt, border: `1px solid ${T.border}`,
                borderRadius: 8, padding: "7px 12px", color: T.textSub,
                fontSize: 12, outline: "none", cursor: "pointer",
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="budget">Best Value</option>
              <option value="new">Newest</option>
              <option value="name">A–Z</option>
            </select>

            {/* View toggle */}
            <div style={{ display: "flex", border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
              {[["grid", <LayoutGrid size={14} />], ["list", <List size={14} />]].map(([mode, icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    background: viewMode === mode ? T.accentDim : T.surfaceAlt,
                    border: "none", cursor: "pointer", padding: "7px 11px",
                    color: viewMode === mode ? T.accent : T.muted,
                    display: "flex", alignItems: "center",
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* ACTIVE FILTER CHIPS */}
          {(selectedBrands.size > 0 || debouncedSearch) && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {[...selectedBrands].map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: `${bc(brand)}14`,
                    border: `1px solid ${bc(brand)}35`,
                    borderRadius: 20, padding: "5px 12px",
                    cursor: "pointer", color: T.text,
                    fontSize: 11, fontFamily: "'Space Grotesk',sans-serif",
                    transition: "background 0.15s",
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: bc(brand), flexShrink: 0 }} />
                  {brand}
                  <X size={10} style={{ opacity: 0.5, marginLeft: 2 }} />
                </button>
              ))}
              {debouncedSearch && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${T.border}`, borderRadius: 20, padding: "5px 12px",
                    cursor: "pointer", color: T.muted, fontSize: 11,
                  }}
                >
                  "{debouncedSearch}"
                  <X size={10} style={{ opacity: 0.5 }} />
                </button>
              )}
            </div>
          )}

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "100px 20px", color: T.muted }}>
              <div style={{ fontSize: 44, marginBottom: 14 }}>👟</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: T.text, marginBottom: 8, fontFamily: "'Space Grotesk',sans-serif" }}>No shoes found</div>
              <div style={{ fontSize: 13 }}>Try adjusting your filters or search</div>
            </div>
          )}

          {/* GRID / LIST */}
          {viewMode === "grid" ? (
            <div
              className="product-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 16,
              }}
            >
              {pagedItems.map(item => (
                <ProductCard key={item.id} item={item} viewMode="grid" />
              ))}
            </div>
          ) : (
            <div className="product-grid-list" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {pagedItems.map(item => (
                <ProductCard key={item.id} item={item} viewMode="list" />
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 48, flexWrap: "wrap" }}>
              <button
                onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); scrollToTop(); }}
                disabled={currentPage === 1}
                style={{
                  background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8,
                  padding: "8px 16px", cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  color: currentPage === 1 ? T.dim : T.textSub,
                  fontSize: 12, fontFamily: "'Space Mono',monospace",
                  opacity: currentPage === 1 ? 0.4 : 1, transition: "all 0.15s",
                }}
              >← Prev</button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => {
                const show = pg === 1 || pg === totalPages || Math.abs(pg - currentPage) <= 2;
                const showDots = (pg === currentPage - 3 && pg !== 1) || (pg === currentPage + 3 && pg !== totalPages);
                if (showDots) return <span key={pg} style={{ color: T.muted, fontFamily: "'Space Mono',monospace", fontSize: 12 }}>…</span>;
                if (!show) return null;
                return (
                  <button
                    key={pg}
                    onClick={() => { setCurrentPage(pg); scrollToTop(); }}
                    style={{
                      background: pg === currentPage ? `linear-gradient(135deg, ${T.accent}, ${T.accent2})` : T.surface,
                      border: `1px solid ${pg === currentPage ? "transparent" : T.border}`,
                      borderRadius: 8, width: 36, height: 36, cursor: "pointer",
                      color: pg === currentPage ? "#000" : T.textSub,
                      fontSize: 12, fontFamily: "'Space Mono',monospace",
                      fontWeight: pg === currentPage ? 700 : 400,
                      transition: "all 0.15s",
                    }}
                  >{pg}</button>
                );
              })}

              <button
                onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); scrollToTop(); }}
                disabled={currentPage === totalPages}
                style={{
                  background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8,
                  padding: "8px 16px", cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                  color: currentPage === totalPages ? T.dim : T.textSub,
                  fontSize: 12, fontFamily: "'Space Mono',monospace",
                  opacity: currentPage === totalPages ? 0.4 : 1, transition: "all 0.15s",
                }}
              >Next →</button>
            </div>
          )}

          {totalPages > 1 && (
            <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, color: T.muted, fontFamily: "'Space Mono',monospace" }}>
              Page {currentPage} of {totalPages} · {filtered.length} shoes
            </div>
          )}
        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "28px 24px", textAlign: "center", background: T.surface }}>
        <div style={{ marginBottom: 6 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: T.muted, letterSpacing: "0.08em" }}>
            LOLOBUYSPREAD.CH · USE CODE{" "}
            <a href={INVITE_LINK} target="_blank" rel="noopener noreferrer" style={{ color: T.accent, textDecoration: "none" }}>{INVITE_CODE}</a>
            {" "}FOR DISCOUNTS
          </span>
        </div>
        <div style={{ fontSize: 11, color: T.dim, fontFamily: "'Space Mono',monospace" }}>
          {ALL_ITEMS.length} curated shoes · Updated weekly
        </div>
      </footer>

      {/* ── BACK TO TOP ── */}
      {showBackTop && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed", bottom: 24, right: 24, width: 42, height: 42,
            borderRadius: "50%", background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`,
            border: "none", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            boxShadow: `0 4px 24px ${T.accent}40`, zIndex: 90, color: "#000",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 32px ${T.accent}50`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 4px 24px ${T.accent}40`; }}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}

