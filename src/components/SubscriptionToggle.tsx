interface SubscriptionToggleProps {
    isSubscription: boolean;
    onToggle: () => void;
    discount?: number;
}

export default function SubscriptionToggle({ isSubscription, onToggle, discount = 15 }: SubscriptionToggleProps) {
    return (
        <div className="flex items-center gap-3">
            <button
                id="subscription-toggle"
                onClick={onToggle}
                className={`relative w-12 h-6 rounded-full transition-all duration-300 ${isSubscription
                        ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30'
                        : 'bg-slate-600'
                    }`}
            >
                <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${isSubscription ? 'left-[26px]' : 'left-0.5'
                        }`}
                />
            </button>
            <div className="flex flex-col">
                <span className={`text-sm font-medium transition-colors ${isSubscription ? 'text-emerald-400' : 'text-slate-400'}`}>
                    Subscribe & Save
                </span>
                {isSubscription && (
                    <span className="text-emerald-500 text-xs font-semibold animate-fade-in">
                        {discount}% off every order
                    </span>
                )}
            </div>
        </div>
    );
}
