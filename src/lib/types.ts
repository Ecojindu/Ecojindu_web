/** Mirrors the backend's Pydantic response models. Money is always kobo. */

export type UserRole = "passenger" | "driver" | "operations" | "super_admin";

export type BookingStatus =
  | "pending_payment"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export type TripStatus = "scheduled" | "boarding" | "departed" | "arrived" | "cancelled";

/** What a route sells. Only `airport` books individual seats on the timetable. */
export type ServiceType = "airport" | "rail" | "charter";

export type CharterStatus =
  | "requested"
  | "quoted"
  | "confirmed"
  | "assigned"
  | "completed"
  | "cancelled"
  | "declined";

export interface CharterRequest {
  id: string;
  reference: string;
  status: CharterStatus;
  contact_name: string;
  contact_phone: string;
  contact_email: string | null;
  organisation: string | null;
  route_id: string | null;
  route_name: string | null;
  origin_text: string;
  destination_text: string;
  service_date: string;
  preferred_time: string | null;
  passengers: number;
  return_trip: boolean;
  notes: string | null;
  quoted_amount_kobo: number | null;
  quote_notes: string | null;
  vehicle_id: string | null;
  vehicle_name: string | null;
  driver_id: string | null;
  driver_name: string | null;
  trip_id: string | null;
  quoted_at: string | null;
  confirmed_at: string | null;
  cancelled_at: string | null;
  cancellation_reason: string | null;
  created_at: string;
}

export interface CharterResponse {
  charter: CharterRequest;
  payment: PaymentInit | null;
  indicative_amount_kobo: number | null;
  message: string;
}

export interface RouteStop {
  id: string;
  name: string;
  lat: number | null;
  lng: number | null;
  order: number;
  pickup_allowed: boolean;
}

export interface Route {
  id: string;
  name: string;
  code: string;
  origin_terminal: string;
  destination: string;
  distance_km: number;
  duration_mins: number;
  base_fare_kobo: number;
  service_type: ServiceType;
  charter_fare_kobo: number | null;
  is_active: boolean;
  description: string | null;
  stops: RouteStop[];
}

export interface Trip {
  id: string;
  route_id: string;
  route_name: string;
  origin_terminal: string;
  destination: string;
  service_date: string;
  departure_datetime: string;
  arrival_estimate: string | null;
  duration_mins: number;
  status: TripStatus;
  seats_total: number;
  seats_booked: number;
  seats_available: number;
  fare_kobo: number;
  vehicle_id: string | null;
  vehicle_name: string | null;
  vehicle_model: string | null;
  driver_id: string | null;
  driver_name: string | null;
  is_bookable: boolean;
}

export interface Ticket {
  qr_token: string;
  qr_image_url: string;
  issued_at: string;
  checked_in_at: string | null;
}

export interface Booking {
  id: string;
  booking_ref: string;
  trip_id: string;
  user_id: string | null;
  subscription_id: string | null;
  passenger_name: string;
  passenger_phone: string;
  passenger_email: string | null;
  seats: number;
  seats_male: number;
  seats_female: number;
  seat_numbers: string[];
  original_amount_kobo?: number | null;
  discount_kobo?: number;
  amount_kobo: number;
  coupon_id?: string | null;
  source: string;
  status: BookingStatus;
  hold_expires_at: string | null;
  confirmed_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  trip: Trip | null;
  ticket: Ticket | null;
  payment?: PaymentInit | null;
}

export interface PaymentInit {
  reference: string;
  authorization_url: string;
  access_code: string;
  public_key: string;
  amount_kobo: number;
  email: string;
}

export interface BookingCreateResponse {
  booking: Booking;
  payment: PaymentInit | null;
  hold_expires_at: string | null;
  message: string;
}

export interface Plan {
  id: string;
  name: string;
  code: string;
  price_kobo: number;
  ride_credits: number;
  validity_days: number;
  description: string | null;
  perks: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  plan_name: string | null;
  subscriber_name: string | null;
  subscriber_phone: string | null;
  credits_total: number;
  credits_used: number;
  credits_remaining: number;
  starts_at: string | null;
  expires_at: string | null;
  status: string;
  amount_paid_kobo: number;
  created_at: string;
}

export interface SubscriptionPurchaseResponse {
  subscription: Subscription;
  payment: PaymentInit;
  message: string;
}

export interface User {
  id: string;
  full_name: string;
  email: string | null;
  phone: string;
  role: UserRole;
  is_active: boolean;
  phone_verified: boolean;
  email_verified: boolean;
  notify_email: boolean;
  notify_sms: boolean;
  notify_whatsapp: boolean;
  created_at: string;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface AuthResponse {
  user: User;
  tokens: TokenPair;
}

export interface PaymentVerification {
  reference: string;
  status: string;
  amount_kobo: number;
  paid: boolean;
  booking_ref: string | null;
  subscription_id: string | null;
  charter_reference?: string | null;
  message: string;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details: Record<string, unknown>;
    request_id: string;
  };
}

export interface TicketExtraction {
  passenger_names: string[];
  airline: string | null;
  flight_number: string | null;
  departure_airport: string | null;
  departure_datetime: string | null;
  arrival_airport: string | null;
  arrival_datetime: string | null;
  pnr: string | null;
}

export interface ShuttleSuggestion {
  trip: Trip | null;
  fits: boolean;
  check_in_by: string;
  message: string;
  alternatives: Trip[];
}

export interface TicketReadingResponse {
  extraction: TicketExtraction;
  suggestion: ShuttleSuggestion;
  privacy_note: string;
}

export interface FlightStatus {
  flight_number: string;
  date: string;
  status: string;
  message: string;
  airline: string | null;
  departure_airport: string | null;
  departure_scheduled: string | null;
  departure_estimated: string | null;
  arrival_airport: string | null;
  delay_minutes: number | null;
}

export interface ReferralValidateResponse {
  valid: boolean;
  code: string;
  message: string | null;
  referrer_first_name: string | null;
}

export interface ReferralOverview {
  referral_code: string;
  referral_link: string;
  program_active: boolean;
  current_reward_percentage: number;
  coupon_validity_days: number;
  total_referrals: number;
  pending_referrals: number;
  successful_referrals: number;
  coupons_earned: number;
  available_coupons: number;
  redeemed_coupons: number;
  total_discount_saved_kobo: number;
}

export interface ReferralActivityItem {
  id: string;
  referred_user_display: string;
  code_used: string;
  status: "pending" | "qualified" | "rewarded" | "rejected" | "revoked" | string;
  reward_percentage: number | null;
  reward_coupon_code: string | null;
  attributed_at: string;
  qualified_at: string | null;
  rewarded_at: string | null;
  rejection_reason: string | null;
}

export interface CouponItem {
  id: string;
  code: string;
  user_id: string;
  source_type: string;
  referral_id: string | null;
  discount_type: string;
  discount_percentage: number | string;
  max_discount_kobo: number | null;
  min_booking_amount_kobo: number;
  eligible_service_types: string[];
  status: "available" | "reserved" | "redeemed" | "expired" | "revoked" | string;
  reserved_booking_id: string | null;
  reserved_at: string | null;
  redeemed_at: string | null;
  expires_at: string | null;
  revoked_reason: string | null;
  created_at: string;
}

export interface CouponValidateResponse {
  valid: boolean;
  coupon: CouponItem | null;
  original_amount_kobo: number;
  discount_kobo: number;
  final_amount_kobo: number;
  message: string;
}
