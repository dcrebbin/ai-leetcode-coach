export default function AppBar(props: any) {
  return (
    <header className="flex flex-row items-center justify-between bg-white drop-shadow-md h-max px-2">
      <img alt="Up It Quest Logo" src="/images/up-it-quest-logo.png" width={80} height={80} className="p-1" />
      <button
        onClick={() => {
          props.setSettingsOpen(true);
        }}
        className="px-2 p-1 text-xl bg-black text-white rounded-md font-sans drop-shadow-md"
      >
        Settings
      </button>
    </header>
  );
}
