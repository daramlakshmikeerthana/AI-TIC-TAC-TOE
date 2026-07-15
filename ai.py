def get_best_move(board, ai_symbol, human_symbol):
    best_score = float("-inf")
    best_move = None

    for move in available_moves(board):
        board[move // 3][move % 3] = ai_symbol
        score = minimax(board, False, ai_symbol, human_symbol)
        board[move // 3][move % 3] = " "

        if score > best_score:
            best_score = score
            best_move = move

    return best_move


def minimax(board, is_maximizing, ai_symbol, human_symbol):
    winner = get_winner(board)
    if winner == ai_symbol:
        return 1
    if winner == human_symbol:
        return -1
    if not available_moves(board):
        return 0

    if is_maximizing:
        best_score = float("-inf")
        for move in available_moves(board):
            board[move // 3][move % 3] = ai_symbol
            score = minimax(board, False, ai_symbol, human_symbol)
            board[move // 3][move % 3] = " "
            best_score = max(best_score, score)
        return best_score

    best_score = float("inf")
    for move in available_moves(board):
        board[move // 3][move % 3] = human_symbol
        score = minimax(board, True, ai_symbol, human_symbol)
        board[move // 3][move % 3] = " "
        best_score = min(best_score, score)
    return best_score


def available_moves(board):
    moves = []
    for row in range(3):
        for col in range(3):
            if board[row][col] == " ":
                moves.append(row * 3 + col)
    return moves


def get_winner(board):
    lines = []
    lines.extend(board)
    lines.extend([list(column) for column in zip(*board)])
    lines.append([board[0][0], board[1][1], board[2][2]])
    lines.append([board[0][2], board[1][1], board[2][0]])

    for line in lines:
        if line[0] != " " and line[0] == line[1] == line[2]:
            return line[0]
    return None
