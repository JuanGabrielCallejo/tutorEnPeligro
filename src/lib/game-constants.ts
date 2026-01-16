export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 500;
export const GROUND_Y = GAME_HEIGHT - 50;

export const GRAVITY = 0.7;
export const JUMP_FORCE = -16;
export const PLAYER_SPEED = 5;
export const PLAYER_MAX_SPEED = 7;

export const CHARACTER_WIDTH = 176;
export const CHARACTER_HEIGHT = 272;
export const CHARACTER_CROUCH_HEIGHT = 152;

// Hitbox adjustments
export const HITBOX_X_INSET = 48; // reduces width from each side
export const HITBOX_Y_INSET_TOP = 52; // reduces height from the top
export const HITBOX_Y_INSET_CROUCH_TOP = 32; // reduces height from top when crouching

export const OBSTACLE_WIDTH_MIN = 60;
export const OBSTACLE_WIDTH_MAX = 120;
export const OBSTACLE_SPAWN_DISTANCE_MIN = 400;
export const OBSTACLE_SPAWN_DISTANCE_MAX = 700;
export const OBSTACLE_MIN_HEIGHT = 40;
export const OBSTACLE_MAX_HEIGHT = 120;
