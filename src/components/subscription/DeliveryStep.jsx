import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Sun, Moon, Plus, Check, AlertCircle } from "lucide-react";
import { useSubscriptionStore } from "@/store/subscriptionStore";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import Input, { Select } from "@/components/ui/Input";

const SERVICEABLE_PINCODES = [
  "560001",
  "560002",
  "560003",
  "560004",
  "560005",
  "560006",
  "560007",
  "560008",
  "560034",
  "560076",
  "400001",
  "400002",
  "400003",
  "400016",
  "400050",
  "400051",
  "400052",
  "400053",
  "400054",
  "400055",
  "110001",
  "110003",
  "110005",
  "110006",
  "110007",
  "110008",
  "110009",
  "110010",
  "110016",
  "110017",
  "600001",
  "600002",
  "600003",
  "600004",
  "600010",
  "600018",
  "600020",
  "600041",
  "500001",
  "500002",
  "500003",
  "500004",
  "500005",
  "500006",
  "500008",
  "500026",
  "500032",
  "600001",
  "600002",
  "641001",
  "641002",
  "641003",
  "641004",
  "641005",
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

const WEEKDAYS = [
  { id: "monday", label: "Mon" },
  { id: "tuesday", label: "Tue" },
  { id: "wednesday", label: "Wed" },
  { id: "thursday", label: "Thu" },
  { id: "friday", label: "Fri" },
  { id: "saturday", label: "Sat" },
  { id: "sunday", label: "Sun" },
];

export default function DeliveryStep() {
  const {
    setDeliveryAddress,
    setNewAddress,
    setDeliverySlot,
    deliveryAddressId,
    newAddress,
    deliverySlot,
    deliveryDays,
    toggleDeliveryDay,
    nextStep,
    setStep,
  } = useSubscriptionStore();
  const { user } = useAuth();

  const [showAddForm, setShowAddForm] = useState(false);
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [checkingPincode, setCheckingPincode] = useState(false);

  const [form, setForm] = useState({
    label: "Home",
    full_name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    landmark: "",
    city: "",
    state: "Karnataka",
    pincode: "",
  });

  async function checkPincode(pincode) {
    if (pincode.length !== 6) {
      setPincodeStatus(null);
      return;
    }
    setCheckingPincode(true);
    await new Promise((r) => setTimeout(r, 400));
    const serviceable = SERVICEABLE_PINCODES.includes(pincode);
    setPincodeStatus(serviceable ? "serviceable" : "not_serviceable");
    setCheckingPincode(false);
  }

  function handlePincodeChange(e) {
    const val = e.target.value.replace(/\D/g, "").slice(0, 6);
    setForm({ ...form, pincode: val });
    checkPincode(val);
  }

  function handleSaveAddress() {
    if (
      !form.full_name ||
      !form.address_line1 ||
      !form.city ||
      !form.pincode ||
      pincodeStatus !== "serviceable"
    )
      return;
    setNewAddress(form);
    setShowAddForm(false);
  }

  function handleBack() {
    setStep(2); // Back to Build Box
  }

  function handleContinue() {
    nextStep(); // → step 4 (Review)
  }

  const canContinue =
    (deliveryAddressId || newAddress) &&
    deliverySlot &&
    deliveryDays.length === 2;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-2">
          Delivery Details
        </h2>
        <p className="text-brand-muted">
          Where and when should we deliver your box?
        </p>
      </div>

      {/* Address Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider">
            Delivery Address
          </h3>
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1.5 text-sm text-brand-red hover:text-brand-red-light font-medium"
            >
              <Plus size={14} /> Add Address
            </button>
          )}
        </div>

        {newAddress && !showAddForm && (
          <div className="card-surface p-4 border-brand-red">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-brand-red/20 flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-brand-red" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 bg-brand-border rounded text-brand-muted">
                    {newAddress.label}
                  </span>
                  <Check size={14} className="text-brand-red" />
                </div>
                <p className="text-sm font-medium text-brand-cream mt-1">
                  {newAddress.full_name}
                </p>
                <p className="text-xs text-brand-muted">
                  {newAddress.address_line1}
                  {newAddress.address_line2
                    ? `, ${newAddress.address_line2}`
                    : ""}
                </p>
                <p className="text-xs text-brand-muted">
                  {newAddress.city}, {newAddress.state} — {newAddress.pincode}
                </p>
              </div>
              <button
                onClick={() => {
                  setNewAddress(null);
                  setShowAddForm(true);
                }}
                className="ml-auto text-xs text-brand-muted hover:text-brand-cream"
              >
                Change
              </button>
            </div>
          </div>
        )}

        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-surface p-5 space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              {["Home", "Work", "Other"].map((l) => (
                <button
                  key={l}
                  onClick={() => setForm({ ...form, label: l })}
                  className={`py-2 rounded-xl text-sm font-medium border transition-colors ${
                    form.label === l
                      ? "border-brand-red bg-brand-red/10 text-brand-red"
                      : "border-brand-border text-brand-muted"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Full Name *"
                value={form.full_name}
                onChange={(e) =>
                  setForm({ ...form, full_name: e.target.value })
                }
                placeholder="Rahul Sharma"
              />
              <Input
                label="Phone *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="9876543210"
                type="tel"
              />
            </div>

            <Input
              label="Address Line 1 *"
              value={form.address_line1}
              onChange={(e) =>
                setForm({ ...form, address_line1: e.target.value })
              }
              placeholder="Flat no., Building name, Street"
            />
            <Input
              label="Address Line 2"
              value={form.address_line2}
              onChange={(e) =>
                setForm({ ...form, address_line2: e.target.value })
              }
              placeholder="Area, Colony (optional)"
            />
            <Input
              label="Landmark"
              value={form.landmark}
              onChange={(e) => setForm({ ...form, landmark: e.target.value })}
              placeholder="Near landmark (optional)"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                label="City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Bangalore"
              />
              <Select
                label="State *"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <div>
                <Input
                  label="Pincode *"
                  value={form.pincode}
                  onChange={handlePincodeChange}
                  placeholder="560001"
                  maxLength={6}
                />
                {checkingPincode && (
                  <p className="text-xs text-brand-muted mt-1">
                    Checking serviceability...
                  </p>
                )}
                {!checkingPincode && pincodeStatus === "serviceable" && (
                  <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                    <Check size={11} /> We deliver here!
                  </p>
                )}
                {!checkingPincode && pincodeStatus === "not_serviceable" && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> Not serviceable yet
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSaveAddress}
                disabled={
                  !form.full_name ||
                  !form.address_line1 ||
                  !form.city ||
                  pincodeStatus !== "serviceable"
                }
              >
                Save Address
              </Button>
            </div>
          </motion.div>
        )}

        {!newAddress && !showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full p-6 rounded-2xl border-2 border-dashed border-brand-border text-brand-muted hover:border-brand-red/50 hover:text-brand-red transition-colors flex flex-col items-center gap-2"
          >
            <MapPin size={24} />
            <span className="text-sm font-medium">Add delivery address</span>
          </button>
        )}
      </div>

      {/* Delivery Days Selection */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-1">
          Delivery Days
        </h3>
        <p className="text-xs text-brand-muted mb-3">
          Choose 2 days per week for your deliveries
        </p>
        <div className="flex gap-2 flex-wrap">
          {WEEKDAYS.map((day) => {
            const isSelected = deliveryDays.includes(day.id);
            return (
              <button
                key={day.id}
                onClick={() => toggleDeliveryDay(day.id)}
                className={`flex flex-col items-center px-4 py-3 rounded-xl border-2 min-w-[56px] transition-all ${
                  isSelected
                    ? "border-brand-red bg-brand-red/10 text-brand-red"
                    : "border-brand-border text-brand-muted hover:border-brand-red/40"
                }`}
              >
                <span className="text-sm font-semibold">{day.label}</span>
                {isSelected && <Check size={12} className="mt-1" />}
              </button>
            );
          })}
        </div>
        {deliveryDays.length > 0 && deliveryDays.length < 2 && (
          <p className="text-xs text-brand-muted mt-2">Select 1 more day</p>
        )}
        {deliveryDays.length === 2 && (
          <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
            <Check size={11} /> Deliveries on{" "}
            {WEEKDAYS.find((d) => d.id === deliveryDays[0])?.label} &{" "}
            {WEEKDAYS.find((d) => d.id === deliveryDays[1])?.label} every week
          </p>
        )}
      </div>

      {/* Delivery Slot */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
          Delivery Slot
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              id: "morning",
              label: "Morning",
              time: "7:00 AM – 10:00 AM",
              icon: Sun,
            },
            {
              id: "evening",
              label: "Evening",
              time: "5:00 PM – 8:00 PM",
              icon: Moon,
            },
          ].map(({ id, label, time, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setDeliverySlot(id)}
              className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${
                deliverySlot === id
                  ? "border-brand-red bg-brand-red/10"
                  : "border-brand-border bg-brand-surface hover:border-brand-red/40"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${deliverySlot === id ? "bg-brand-red/20" : "bg-brand-border"}`}
              >
                <Icon
                  size={18}
                  className={
                    deliverySlot === id ? "text-brand-red" : "text-brand-muted"
                  }
                />
              </div>
              <div>
                <p className="font-semibold text-brand-cream text-sm">
                  {label}
                </p>
                <p className="text-xs text-brand-muted">{time}</p>
              </div>
              {deliverySlot === id && (
                <Check size={16} className="text-brand-red ml-auto" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={handleBack}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={!canContinue} size="lg">
          Review Order
        </Button>
      </div>
    </div>
  );
}
