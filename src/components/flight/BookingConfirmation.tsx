
import { Button, Card, Result, Typography } from "antd";

interface BookingConfirmationProps {
  bookingId: string;
  onBackHome: () => void;
  onViewBookings: () => void;
}

const BookingConfirmation = ({
  bookingId,
  onBackHome,
  onViewBookings,
}: BookingConfirmationProps) => {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Card className="rounded-2xl shadow-sm">
        <Result
          status="success"
          title="Booking Saved Successfully!"
          subTitle="Your demo booking has been saved to My Bookings."
        />

        <div className="rounded-lg bg-gray-50 p-5 text-center">
          <Typography.Text type="secondary">
            Your Booking ID
          </Typography.Text>

          <Typography.Title level={3} className="!mb-0">
            {bookingId}
          </Typography.Title>
        </div>

        <Typography.Paragraph
          type="secondary"
          className="mt-5 text-center"
        >
          This is a frontend demonstration. No real airline ticket
          has been issued and no payment has been processed.
        </Typography.Paragraph>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="primary" onClick={onViewBookings}>
            View My Bookings
          </Button>

          <Button onClick={onBackHome}>
            Back to Home
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default BookingConfirmation;
