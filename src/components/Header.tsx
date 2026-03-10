import MonthPicker from "./MonthPicker";

function Header() {
  return (
    <header className="py-3 px-6 rounded-full shadow-sm fixed top-2 max-w-300 mx-auto w-[95%] mb-6 bg-white z-99 flex items-center justify-between max-[900px]:top-0 max-[900px]:w-full max-[900px]:left-0 max-[900px]:rounded-none max-[600px]:py-1 max-[600px]:px-3">
      <div className="flex items-center gap-1">
        <img
          src="/img/finance_tracker.png"
          alt="Finance tracker logo"
          className="max-h-22.5 min-h-22.5"
        />
        <p className="text-primary-900 font-inter text-[26px] tracking-tight max-[500px]:hidden">
          Finance Tracker
        </p>
      </div>
      <div>
        {" "}
        <MonthPicker />
      </div>
    </header>
  );
}

export default Header;
