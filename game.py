class TicTacToe:
    def __init__(self):
        self.board = [[" " for _ in range(3)] for _ in range(3)]

    def make_move(self, position, player):
        row, col = divmod(position, 3)
        if self.board[row][col] != " ":
            return False
        self.board[row][col] = player
        return True

    def get_winner(self):
        lines = []
        lines.extend(self.board)
        lines.extend([list(column) for column in zip(*self.board)])
        lines.append([self.board[0][0], self.board[1][1], self.board[2][2]])
        lines.append([self.board[0][2], self.board[1][1], self.board[2][0]])

        for line in lines:
            if line[0] != " " and line[0] == line[1] == line[2]:
                return line[0]
        return None

    def is_draw(self):
        return all(cell != " " for row in self.board for cell in row) and self.get_winner() is None

    def is_game_over(self):
        return self.get_winner() is not None or self.is_draw()

    def available_moves(self):
        moves = []
        for row in range(3):
            for col in range(3):
                if self.board[row][col] == " ":
                    moves.append(row * 3 + col)
        return moves
