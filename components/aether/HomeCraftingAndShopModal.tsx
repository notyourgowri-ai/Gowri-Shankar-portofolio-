"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Car,
  Check,
  Hammer,
  Home,
  Landmark,
  RotateCw,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  COLLECTIBLES,
  CRAFTING_RECIPES,
  FURNITURE_CATALOG,
  ITEMS,
  ITEM_MAP,
  PROPERTIES,
  VEHICLES,
  type InventoryItemDefinition,
  type PlacedFurnitureItem,
  type PropertyId,
  type PropertySaveState,
  type VehicleId,
} from "@/data/aetherWorld";

export type HubTab = "vehicles" | "housing" | "crafting" | "shop" | "museum";

export function HomeCraftingAndShopModal({
  initialTab = "vehicles",
  initialShopKind = "general",
  initialPropertyId = "evergreen-cottage",
  shards,
  inventory,
  ownedVehicles,
  activeVehicleId,
  vehicleColor,
  properties,
  collectedIds,
  donatedArtifacts,
  onSelectVehicle,
  onBuyVehicle,
  onChangeVehicleColor,
  onBuyProperty,
  onUpdateProperty,
  onCraftRecipe,
  onBuyItem,
  onSellItem,
  onUsePotion,
  onDonateArtifact,
  onClose,
}: {
  initialTab?: HubTab;
  initialShopKind?: InventoryItemDefinition["shopKinds"][number];
  initialPropertyId?: PropertyId;
  shards: number;
  inventory: Record<string, number>;
  ownedVehicles: VehicleId[];
  activeVehicleId: VehicleId | null;
  vehicleColor: string;
  properties: Record<PropertyId, PropertySaveState>;
  collectedIds: string[];
  donatedArtifacts: string[];
  onSelectVehicle: (id: VehicleId | null) => void;
  onBuyVehicle: (id: VehicleId, price: number) => void;
  onChangeVehicleColor: (color: string) => void;
  onBuyProperty: (id: PropertyId, price: number) => void;
  onUpdateProperty: (id: PropertyId, next: PropertySaveState) => void;
  onCraftRecipe: (recipeId: string) => void;
  onBuyItem: (item: InventoryItemDefinition) => void;
  onSellItem: (itemId: string) => void;
  onUsePotion: (itemId: string) => void;
  onDonateArtifact: (collectibleId: string) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<HubTab>(initialTab);
  const [vehicleFilter, setVehicleFilter] = useState<"all" | "land" | "water" | "air">("all");
  const [selectedPropertyId, setSelectedPropertyId] = useState<PropertyId>(initialPropertyId);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<string>(FURNITURE_CATALOG[0].id);
  const [shopKind, setShopKind] = useState<InventoryItemDefinition["shopKinds"][number]>(initialShopKind);

  const selectedPropSpec =
    PROPERTIES.find((p) => p.id === selectedPropertyId) ?? PROPERTIES[0];
  const selectedPropState = properties[selectedPropertyId];

  const handlePlaceFurniture = (gx: number, gz: number) => {
    if (!selectedPropState?.owned) return;
    const occupied = selectedPropState.furniture.find(
      (f) => f.gridX === gx && f.gridZ === gz
    );
    if (occupied) {
      // Rotate existing item 90 deg
      const updated = selectedPropState.furniture.map((f) =>
        f.instanceId === occupied.instanceId
          ? { ...f, rotationQuarterTurns: (f.rotationQuarterTurns + 1) % 4 }
          : f
      );
      onUpdateProperty(selectedPropertyId, { ...selectedPropState, furniture: updated });
      return;
    }

    const catItem = FURNITURE_CATALOG.find((c) => c.id === selectedFurnitureId);
    if (!catItem) return;
    if (shards < catItem.price) return;

    const placed: PlacedFurnitureItem = {
      instanceId: `f-${Date.now()}-${gx}-${gz}`,
      itemId: catItem.id,
      gridX: gx,
      gridZ: gz,
      rotationQuarterTurns: 0,
    };
    onUpdateProperty(selectedPropertyId, {
      ...selectedPropState,
      furniture: [...selectedPropState.furniture, placed],
    });
    // Deduct furniture placement price via buy trigger
    onBuyItem({
      id: catItem.id,
      name: catItem.name,
      category: "crafted",
      description: "Furniture placement",
      buyPrice: catItem.price,
      sellPrice: 0,
      shopKinds: ["furniture"],
    });
  };

  const handleRemoveFurniture = (instanceId: string) => {
    if (!selectedPropState?.owned) return;
    onUpdateProperty(selectedPropertyId, {
      ...selectedPropState,
      furniture: selectedPropState.furniture.filter((f) => f.instanceId !== instanceId),
    });
  };

  const ownedInventoryEntries = Object.entries(inventory).filter(([, qty]) => qty > 0);
  const discoverableArtifacts = COLLECTIBLES.filter(
    (c) =>
      collectedIds.includes(c.id) &&
      (c.category === "museum-artifact" || c.category === "ancient-book" || c.category === "historical-doc")
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vehicles, Housing, Crafting, and Shops"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#32145F]/82 backdrop-blur-xl p-3 sm:p-6"
    >
      <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-3xl border border-[#D7C3FF]/45 bg-[#FFFFFF] text-[#32145F] shadow-[0_32px_90px_rgba(20,5,50,0.55)] overflow-hidden">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8055D9]/20 px-5 py-3.5 bg-[#F3EDFF]/65">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "vehicles", label: "Vehicles", Icon: Car },
                { id: "housing", label: "Homes & Editor", Icon: Home },
                { id: "crafting", label: "Crafting", Icon: Hammer },
                { id: "shop", label: "Shops & Bag", Icon: ShoppingBag },
                { id: "museum", label: "Museum", Icon: Landmark },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                  tab === id
                    ? "bg-[#32145F] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#32145F] hover:bg-[#D7C3FF]/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#32145F] px-3.5 py-1.5 font-mono text-xs text-[#FFFFFF]">
              {shards} Shards
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close hub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8055D9]/30 hover:bg-[#32145F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* VEHICLES TAB */}
          {tab === "vehicles" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3EDFF] px-4 py-3">
                <div className="flex gap-1.5">
                  {(["all", "land", "water", "air"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVehicleFilter(cat)}
                      className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.12em] cursor-pointer ${
                        vehicleFilter === cat
                          ? "bg-[#32145F] text-[#FFFFFF]"
                          : "bg-[#FFFFFF] text-[#32145F]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {activeVehicleId && (
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(null)}
                    className="rounded-full bg-[#8055D9] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                  >
                    Dismount &amp; Park Vehicle
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {VEHICLES.filter(
                  (v) => vehicleFilter === "all" || v.category === vehicleFilter
                ).map((v) => {
                  const owned = ownedVehicles.includes(v.id);
                  const active = activeVehicleId === v.id;
                  return (
                    <div
                      key={v.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between ${
                        active ? "border-[#8055D9] bg-[#F3EDFF]" : "border-[#8055D9]/20 bg-[#FFFFFF]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="type-micro text-[#8055D9] uppercase">{v.category}</span>
                          <span className="font-mono text-[11px] text-[#32145F]/75">
                            Top Speed {v.maxSpeed}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold mt-1">{v.name}</h3>
                        <p className="text-xs text-[#32145F]/75 mt-1">{v.description}</p>
                        <p className="text-[11px] text-[#8055D9] mt-2">{v.unlockCondition}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#8055D9]/15 flex items-center justify-between gap-2">
                        <div className="flex gap-1.5">
                          {v.colorVariants.map((col) => (
                            <button
                              key={col}
                              type="button"
                              onClick={() => onChangeVehicleColor(col)}
                              style={{ backgroundColor: col }}
                              className={`h-5 w-5 rounded-full border cursor-pointer ${
                                vehicleColor === col ? "border-[#8055D9] scale-115" : "border-[#32145F]/25"
                              }`}
                            />
                          ))}
                        </div>

                        {owned ? (
                          <button
                            type="button"
                            onClick={() => onSelectVehicle(active ? null : v.id)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                              active
                                ? "bg-[#8055D9] text-[#FFFFFF]"
                                : "bg-[#32145F] text-[#FFFFFF]"
                            }`}
                          >
                            {active ? "Dismount" : "Ride / Spawn"}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={shards < v.price}
                            onClick={() => onBuyVehicle(v.id, v.price)}
                            className="rounded-full border border-[#32145F] px-4 py-1.5 text-xs font-semibold hover:bg-[#32145F] hover:text-[#FFFFFF] disabled:opacity-45 cursor-pointer"
                          >
                            Buy ({v.price} Shards)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* HOUSING & GRID EDITOR TAB */}
          {tab === "housing" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2.5">
                <span className="type-micro text-[#8055D9] block">Your Properties Across Aether World</span>
                {PROPERTIES.map((prop) => {
                  const st = properties[prop.id];
                  const selected = prop.id === selectedPropertyId;
                  return (
                    <button
                      key={prop.id}
                      type="button"
                      onClick={() => setSelectedPropertyId(prop.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#32145F] bg-[#32145F] text-[#FFFFFF]"
                          : "border-[#8055D9]/25 bg-[#F3EDFF]/55 hover:border-[#8055D9]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-lg font-medium">{prop.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.12em]">
                          {st?.owned ? "Owned" : `${prop.price} Shards`}
                        </span>
                      </div>
                      <p className={`text-[11px] mt-0.5 ${selected ? "text-[#D7C3FF]" : "text-[#32145F]/75"}`}>
                        {prop.type} · {prop.gridWidth}×{prop.gridDepth} Floor Grid
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3EDFF] p-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold">{selectedPropSpec.name}</h3>
                    <p className="text-xs text-[#32145F]/75">{selectedPropSpec.description}</p>
                  </div>
                  {!selectedPropState?.owned ? (
                    <button
                      type="button"
                      disabled={shards < selectedPropSpec.price}
                      onClick={() => onBuyProperty(selectedPropSpec.id, selectedPropSpec.price)}
                      className="rounded-full bg-[#32145F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] disabled:opacity-45 cursor-pointer"
                    >
                      Acquire Property ({selectedPropSpec.price} Shards)
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium">Room Light:</span>
                      {(["lavender", "warm-ivory", "starlight"] as const).map((mood) => (
                        <button
                          key={mood}
                          type="button"
                          onClick={() =>
                            onUpdateProperty(selectedPropertyId, {
                              ...selectedPropState,
                              lightingMood: mood,
                            })
                          }
                          className={`rounded-full px-3 py-1 text-[11px] capitalize cursor-pointer ${
                            selectedPropState.lightingMood === mood
                              ? "bg-[#32145F] text-[#FFFFFF]"
                              : "bg-[#FFFFFF] border border-[#8055D9]/25"
                          }`}
                        >
                          {mood.replace("-", " ")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {selectedPropState?.owned && (
                  <>
                    {/* Furniture Selector */}
                    <div>
                      <span className="type-micro text-[#8055D9] block mb-2">
                        Select Furniture to Place (Click grid tile to place or rotate; click trash to remove)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {FURNITURE_CATALOG.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedFurnitureId(item.id)}
                            className={`rounded-full px-3 py-1.5 text-xs cursor-pointer ${
                              selectedFurnitureId === item.id
                                ? "bg-[#32145F] text-[#FFFFFF]"
                                : "bg-[#F3EDFF] border border-[#8055D9]/25"
                            }`}
                          >
                            {item.name} ({item.price})
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Grid Floorplan */}
                    <div
                      className={`rounded-2xl border border-[#8055D9]/30 p-4 ${
                        selectedPropState.lightingMood === "starlight"
                          ? "bg-[#32145F] text-[#FFFFFF]"
                          : selectedPropState.lightingMood === "warm-ivory"
                          ? "bg-[#FAF6FF]"
                          : "bg-[#F3EDFF]"
                      }`}
                    >
                      <div
                        className="grid gap-1.5"
                        style={{
                          gridTemplateColumns: `repeat(${selectedPropSpec.gridWidth}, minmax(0, 1fr))`,
                        }}
                      >
                        {Array.from({ length: selectedPropSpec.gridDepth }).map((_, gz) =>
                          Array.from({ length: selectedPropSpec.gridWidth }).map((__, gx) => {
                            const item = selectedPropState.furniture.find(
                              (f) => f.gridX === gx && f.gridZ === gz
                            );
                            const spec = item
                              ? FURNITURE_CATALOG.find((c) => c.id === item.itemId)
                              : null;

                            return (
                              <div
                                key={`${gx}-${gz}`}
                                onClick={() => handlePlaceFurniture(gx, gz)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handlePlaceFurniture(gx, gz);
                                }}
                                className={`relative h-12 rounded-lg border flex flex-col items-center justify-center p-1 text-center text-[10px] cursor-pointer transition-colors ${
                                  item
                                    ? "bg-[#8055D9] text-[#FFFFFF] border-[#FFFFFF]/50"
                                    : "bg-[#FFFFFF]/70 text-[#32145F]/55 border-[#8055D9]/20 hover:bg-[#D7C3FF]/50"
                                }`}
                              >
                                {spec ? (
                                  <>
                                    <span className="font-semibold leading-tight line-clamp-1">
                                      {spec.name.split(" ").slice(-1)[0]}
                                    </span>
                                    <span className="opacity-75 text-[9px] flex items-center gap-1">
                                      <RotateCw className="h-2.5 w-2.5" />
                                      {item!.rotationQuarterTurns * 90}°
                                    </span>
                                    <button
                                      type="button"
                                      aria-label="Remove item"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleRemoveFurniture(item!.instanceId);
                                      }}
                                      className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#32145F] text-[#FFFFFF] flex items-center justify-center"
                                    >
                                      <Trash2 className="h-2.5 w-2.5" />
                                    </button>
                                  </>
                                ) : (
                                  <span>+</span>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* CRAFTING WORKSHOP TAB */}
          {tab === "crafting" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#F3EDFF] px-4 py-3 text-xs flex flex-wrap justify-between gap-2">
                <span>
                  Combine gathered flowers, wood, marble, minerals, koi fish, and relics into harmless potions, home decor, and exploration gear.
                </span>
                <span className="font-semibold text-[#8055D9]">
                  {CRAFTING_RECIPES.length} Discovered Recipes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CRAFTING_RECIPES.map((rec) => {
                  const out = ITEM_MAP[rec.outputItemId];
                  const canCraft = rec.ingredients.every(
                    (ing) => (inventory[ing.itemId] ?? 0) >= ing.qty
                  );
                  return (
                    <div
                      key={rec.id}
                      className="rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="type-micro text-[#8055D9] uppercase">
                            Station: {rec.stationRequired}
                          </span>
                          <span className="text-xs font-mono text-[#32145F]/75">
                            In Bag: {inventory[rec.outputItemId] ?? 0}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold mt-1">
                          {out?.name} ×{rec.outputQty}
                        </h3>
                        <p className="text-xs text-[#32145F]/75 mt-1">{out?.description}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {rec.ingredients.map((ing) => {
                            const have = inventory[ing.itemId] ?? 0;
                            const ok = have >= ing.qty;
                            return (
                              <span
                                key={ing.itemId}
                                className={`rounded-full px-2.5 py-1 text-[11px] ${
                                  ok
                                    ? "bg-[#F3EDFF] text-[#32145F]"
                                    : "bg-[#32145F]/10 text-[#32145F]/55"
                                }`}
                              >
                                {ITEM_MAP[ing.itemId]?.name}: {have}/{ing.qty}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!canCraft}
                        onClick={() => onCraftRecipe(rec.id)}
                        className="mt-4 w-full rounded-full bg-[#32145F] py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] hover:bg-[#8055D9] disabled:opacity-40 cursor-pointer transition-colors"
                      >
                        {canCraft ? "Craft Item" : "Gather Required Materials"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SHOPS & INVENTORY BAG TAB */}
          {tab === "shop" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Storefront */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "general", label: "General Gear" },
                      { id: "clothing", label: "Clothing Boutique" },
                      { id: "furniture", label: "Furniture Shop" },
                      { id: "pet", label: "Pet Store" },
                      { id: "relic", label: "Relic Trader" },
                      { id: "cafe", label: "Starlight Cafe" },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShopKind(s.id)}
                      className={`rounded-full px-3 py-1.5 text-xs cursor-pointer ${
                        shopKind === s.id
                          ? "bg-[#32145F] text-[#FFFFFF]"
                          : "bg-[#F3EDFF] text-[#32145F]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ITEMS.filter((it) => it.shopKinds.includes(shopKind)).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#8055D9]/20 bg-[#F3EDFF]/40 p-3.5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="type-micro text-[#8055D9] uppercase">{item.category}</span>
                        <h4 className="font-serif text-lg font-semibold">{item.name}</h4>
                        <p className="text-xs text-[#32145F]/75 mt-1">{item.description}</p>
                        {item.effectLabel && (
                          <span className="mt-1.5 inline-block rounded-full bg-[#D7C3FF]/55 px-2.5 py-0.5 text-[10px] font-semibold">
                            {item.effectLabel}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={shards < item.buyPrice}
                        onClick={() => onBuyItem(item)}
                        className="mt-3 rounded-full bg-[#32145F] py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#8055D9] disabled:opacity-40 cursor-pointer"
                      >
                        Buy · {item.buyPrice} Shards
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Player Inventory Bag */}
              <div className="lg:col-span-5 rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/45 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-[#8055D9]" />
                    Traveler Bag
                  </h3>
                  <span className="text-xs text-[#32145F]/70">{ownedInventoryEntries.length} Item Types</span>
                </div>

                {ownedInventoryEntries.length === 0 ? (
                  <p className="text-xs text-[#32145F]/70 py-8 text-center">
                    Your bag is empty — harvest blooms, fish Mirror Lake, or visit shops!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                    {ownedInventoryEntries.map(([id, qty]) => {
                      const def = ITEM_MAP[id];
                      if (!def) return null;
                      return (
                        <div
                          key={id}
                          className="rounded-xl bg-[#FFFFFF] border border-[#8055D9]/20 p-3 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-xs font-semibold">
                              {def.name} ×{qty}
                            </p>
                            <p className="text-[11px] text-[#32145F]/70">
                              {def.effectLabel ?? def.category}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {def.category === "potion" && (
                              <button
                                type="button"
                                onClick={() => onUsePotion(id)}
                                className="rounded-full bg-[#8055D9] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
                              >
                                Drink
                              </button>
                            )}
                            {def.sellPrice > 0 && (
                              <button
                                type="button"
                                onClick={() => onSellItem(id)}
                                className="rounded-full border border-[#32145F]/30 px-2.5 py-1 text-[11px] hover:bg-[#32145F] hover:text-[#FFFFFF] cursor-pointer"
                              >
                                Sell +{def.sellPrice}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MUSEUM OF AETHER TAB */}
          {tab === "museum" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#F3EDFF] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl font-semibold">Celestia Museum Exhibitions</h3>
                  <p className="text-xs text-[#32145F]/75">
                    Donate discovered Museum Artifacts, Ancient Books &amp; Historical Documents to preserve civilization lore and earn Shards.
                  </p>
                </div>
                <span className="rounded-full bg-[#32145F] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF]">
                  {donatedArtifacts.length} Curated Displays
                </span>
              </div>

              {discoverableArtifacts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#8055D9]/35 p-10 text-center text-sm text-[#32145F]/75">
                  Find Museum Artifacts, Ancient Books, or Historical Documents in the 14 realms to donate exhibits here.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {discoverableArtifacts.map((art) => {
                    const donated = donatedArtifacts.includes(art.id);
                    return (
                      <div
                        key={art.id}
                        className="rounded-2xl border border-[#8055D9]/25 bg-[#FFFFFF] p-4 flex flex-col justify-between"
                      >
                        <div>
                          <span className="type-micro text-[#8055D9] uppercase">{art.category}</span>
                          <h4 className="font-serif text-lg font-semibold mt-1">{art.title}</h4>
                          <p className="text-xs text-[#32145F]/75 mt-1">{art.hint}</p>
                        </div>
                        <button
                          type="button"
                          disabled={donated}
                          onClick={() => onDonateArtifact(art.id)}
                          className={`mt-4 inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold ${
                            donated
                              ? "bg-[#F3EDFF] text-[#8055D9] cursor-default"
                              : "bg-[#32145F] text-[#FFFFFF] hover:bg-[#8055D9] cursor-pointer"
                          }`}
                        >
                          {donated ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> Exhibited
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3.5 w-3.5" /> Donate (+110 Shards)
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
