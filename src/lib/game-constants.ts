export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 500;
export const GROUND_Y = GAME_HEIGHT - 50;

export const GRAVITY = 0.5;
export const JUMP_FORCE = -18;
export const PLAYER_SPEED = 3;
export const PLAYER_MAX_SPEED = 5;

export const CHARACTER_WIDTH = 88;
export const CHARACTER_HEIGHT = 136;
export const CHARACTER_CROUCH_HEIGHT = 76;

// Hitbox adjustments
export const HITBOX_X_INSET = 24; // reduces width from each side
export const HITBOX_Y_INSET_TOP = 26; // reduces height from the top
export const HITBOX_Y_INSET_CROUCH_TOP = 16; // reduces height from top when crouching

export const OBSTACLE_SPAWN_DISTANCE_MIN = 400;
export const OBSTACLE_SPAWN_DISTANCE_MAX = 700;
