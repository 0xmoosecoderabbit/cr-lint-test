int main() {
    // Padding deliberately keeps the original memory-mapped source longer than
    // the constructor-generated marker-bearing diagnostic source.
    // 00000000000000000000000000000000000000000000000000000000000000000000
    // 11111111111111111111111111111111111111111111111111111111111111111111
    return 0;
}
