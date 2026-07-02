export default function Button({
    children,
    type = "button",
    onClick,
    loading = false
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 disabled:bg-gray-400"
        >
            {loading ? "Please wait..." : children}
        </button>
    );
}