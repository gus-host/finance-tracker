import React, { forwardRef } from "react";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import "react-datepicker/dist/react-datepicker.css";
import { months } from "../data/months.data";
import type { RootState } from "../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { setMonthYear } from "../redux/features/appSlice";

type CustomToggleProps = {
  value?: string;
  onClick?: () => void;
};

const CustomToggle = forwardRef<HTMLDivElement, CustomToggleProps>(
  ({ value, onClick }, ref) => {
    const [month, year] = (value as string).split("/");

    return (
      <div
        ref={ref}
        onClick={onClick}
        className="py-3 px-6 rounded-full border border-primary-500 hover:shadow-primary-500 hover:shadow-md transition-all cursor-pointer text-primary-500"
      >
        {months[Number(month) - 1]} - {year}
        <span style={{ marginLeft: "8px" }}>▼</span>
      </div>
    );
  },
);

CustomToggle.displayName = "CustomToggle";

const MonthPicker: React.FC = () => {
  const { monthYear } = useSelector((store: RootState) => store.app);
  const dispatch = useDispatch();
  const date = new Date(monthYear?.year, monthYear?.month);

  return (
    <DatePicker
      selected={date}
      onChange={(date: Date | null) => {
        localStorage.setItem(
          "monthYear",
          JSON.stringify({
            month: date?.getMonth(),
            year: date?.getFullYear(),
          }),
        );
        // setSelectedDate(date);
        dispatch(
          setMonthYear({ month: date?.getMonth(), year: date?.getFullYear() }),
        );
      }}
      showMonthYearPicker
      minDate={new Date(2026, 0)} // Jan 2024
      maxDate={new Date()} // Dec 2026
      dateFormat="MM/yyyy"
      customInput={
        <CustomToggle value={date ? format(date, "MMM - yyyy") : ""} />
      }
    />
  );
};

export default MonthPicker;
