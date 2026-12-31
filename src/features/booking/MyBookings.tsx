
import {
  Button,
  Card,
  Empty,
  Popconfirm,
  Tag,
  Typography,
} from "antd";

import {
  Calendar03Icon,
  Cancel01Icon,
  UserGroupIcon,
} from "hugeicons-react";

import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { cancelBooking } from "../../features/booking/bookingSlice";

interface MyBookingsProps {
  onBackHome: () => void;
}

const MyBookings = ({ onBackHome }: MyBookingsProps) => {
  const dispatch = useAppDispatch();

  const bookings = useAppSelector(
    (state) => state.booking.bookings
  );

  const handleCancelBooking = (bookingId: string) => {
    dispatch(cancelBooking(bookingId));
  };

  const formatDate = (date: string) => {
    if (!date) return "Date unavailable";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Typography.Title level={2} className="!mb-1">
            My Bookings
          </Typography.Title>

          <Typography.Text type="secondary">
            View and manage your flight bookings.
          </Typography.Text>
        </div>

        <Button onClick={onBackHome}>
          Back to Flights
        </Button>
      </div>

      {bookings.length === 0 ? (
        <Card>
          <Empty
            description="You haven't made any bookings yet."
          >
            <Button type="primary" onClick={onBackHome}>
              Search Flights
            </Button>
          </Empty>
        </Card>
      ) : (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <Card
              key={booking.id}
              className="rounded-xl shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Typography.Title level={4} className="!mb-1">
                    {booking.flight.airline}
                  </Typography.Title>

                  <Typography.Text type="secondary">
                    Booking ID: {booking.id}
                  </Typography.Text>
                </div>

                <Tag
                  color={
                    booking.status === "confirmed"
                      ? "success"
                      : "error"
                  }
                >
                  {booking.status.toUpperCase()}
                </Tag>
              </div>

              <div className="my-5 grid grid-cols-1 gap-5 rounded-lg bg-gray-50 p-4 sm:grid-cols-3">
                <div>
                  <Typography.Text type="secondary">
                    Flight route
                  </Typography.Text>

                  <div className="mt-1 font-semibold">
                    {booking.flight.from} → {booking.flight.to}
                  </div>

                  <Typography.Text type="secondary">
                    {booking.flight.flightNumber}
                  </Typography.Text>
                </div>

                <div>
                  <Typography.Text type="secondary">
                    <Calendar03Icon className="mr-1 inline-block" />
                    Departure date
                  </Typography.Text>

                  <div className="mt-1 font-semibold">
                    {formatDate(booking.departureDate)}
                  </div>

                  <Typography.Text type="secondary">
                    {booking.flight.departureTime}
                  </Typography.Text>
                </div>

                <div>
                  <Typography.Text type="secondary">
                    <UserGroupIcon className="mr-1 inline-block" />
                    Passengers
                  </Typography.Text>

                  <div className="mt-1 font-semibold">
                    {booking.passengers}
                  </div>

                  <Typography.Text type="secondary">
                    Total fare
                  </Typography.Text>

                  <div className="font-semibold text-blue-600">
                    ₹{booking.totalAmount.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Typography.Text type="secondary">
                  Booked on:{" "}
                  {new Date(booking.createdAt).toLocaleDateString("en-IN")}
                </Typography.Text>

                {booking.status === "confirmed" && (
                  <Popconfirm
                    title="Cancel this booking?"
                    description="This demo will mark the booking as cancelled."
                    okText="Yes, cancel"
                    cancelText="Keep booking"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => handleCancelBooking(booking.id)}
                  >
                    <Button danger icon={<Cancel01Icon />}>
                      Cancel Booking
                    </Button>
                  </Popconfirm>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
