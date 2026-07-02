export default function Input({
    label,
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    error
}) {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            />

            {error && (
                <p className="mt-1 text-sm text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}