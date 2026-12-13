"""One Dinkelbach update on three illustrative, already scored draft trees."""
# Expected committed tokens and complete loop time in milliseconds.
trees = {"A": (1.92, 10.0), "B": (2.34, 11.5), "C": (2.50, 13.0)}

if __name__ == "__main__":
    tokens, ms = trees["A"]
    rate = tokens / ms
    gains = {name: g - rate * t for name, (g, t) in trees.items()}
    for name, gain in gains.items():
        print(f"{name}: {gain:+.3f} tokens at {1000 * rate:.2f} tokens/s")
    best = max(gains, key=gains.get)
    tokens, ms = trees[best]
    print(f"Next tree: {best} at {1000 * tokens / ms:.2f} tokens/s")

