function SlotCard({ slot, onBook, disabled }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-lg">{slot.time}</h2>
      <button
        onClick={() => onBook(slot.id)}
        disabled={disabled}
        className={`mt-2 px-4 py-1 rounded text-white ${
          disabled ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {disabled ? "Booking..." : "Book"}
      </button>
    </div>
  );
}

export default SlotCard;
