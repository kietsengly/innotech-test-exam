def tri(rows):
    for i in range(1, rows + 1):
        # Print spaces
        print(' ' * (rows - i), end='')
        # Print stars
        print('*' * (2 * i - 1))
tri(4)