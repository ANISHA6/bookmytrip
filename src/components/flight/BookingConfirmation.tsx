
import { Button, Card } from "antd";

import {
  CheckmarkCircle02Icon,
  Airplane01Icon,
} from "hugeicons-react";

interface BookingConfirmationProps {
  onBackHome: () => void;
}

function BookingConfirmation({
  onBackHome,
}: BookingConfirmationProps) {
  return (
    <div className="mx-auto mt-16 max-w-xl">

      <Card className="text-center shadow-sm">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckmarkCircle02Icon size={36} />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Booking Details Reviewed!
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Your flight selection and booking details have been
          successfully reviewed. This is a demo flow;
          no actual ticket has been booked.
        </p>

        <div className="my-6 rounded-xl bg-blue-50 p-4">

          <Airplane01Icon
            size={28}
            color="#2563eb"
            className="mx-auto"
          />

          <p className="mt-2 text-sm font-semibold text-blue-700">
            BookMyTrip
          </p>

          <p className="mt-1 text-xs text-blue-500">
            Demo booking workflow
          </p>

        </div>

        <Button
          type="primary"
          size="large"
          block
          onClick={onBackHome}
        >
          Back to Home
        </Button>

      </Card>

    </div>
  );
}

export default BookingConfirmation;
