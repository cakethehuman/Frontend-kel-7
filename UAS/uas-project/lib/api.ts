import { menuItems } from "@/data/menu";

export const API_URL = "";

interface MockUser {
  user_id: number;
  name: string;
  email: string;
  is_admin: number;
  role: string;
  bio: string;
  tags: string;
  avatar: string;
}

interface MockFavorite {
  id: number;
  user_id: number;
  name: string;
  region: string;
  done: boolean;
}

let isLoggedIn = true;

let mockUser: MockUser = {
  user_id: 1,
  name: "Wilson Widodo",
  email: "user@belitung.com",
  is_admin: 0,
  role: "Student & Programmer",
  bio: "I am an Informatics Engineering student from Belitung, and I currently run tutoring classes in Python programming, piano, basketball, and taekwondo.",
  tags: "AnimLovers,Untarian,Soushin",
  avatar: "",
};

let mockFavorites: MockFavorite[] = [
  { id: 1, user_id: 1, name: "Mie Belitung", region: "Sumatra", done: true },
  { id: 2, user_id: 1, name: "Rendang", region: "Sumatra", done: true },
  { id: 3, user_id: 1, name: "Gudeg", region: "Jawa", done: true },
  { id: 4, user_id: 1, name: "Rawon", region: "Jawa", done: false },
  { id: 5, user_id: 1, name: "Ayam Betutu", region: "Bali & Nusa Tenggara", done: false },
  { id: 6, user_id: 1, name: "Coto Makassar", region: "Sulawesi", done: false },
  { id: 7, user_id: 1, name: "Papeda", region: "Maluku & Papua", done: false },
  { id: 8, user_id: 1, name: "Soto Banjar", region: "Kalimantan", done: false },
];

const takenTables: number[] = [];
let nextFavId = 9;
let nextOrderNum = 1;

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function parseBody(body?: BodyInit | null): Record<string, unknown> {
  if (typeof body !== "string") return {};
  try {
    return JSON.parse(body) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const method = (init.method || "GET").toUpperCase();
  const body = parseBody(init.body);

  if (path.startsWith("/content")) {
    return jsonResponse({});
  }

  if (path === "/auth/me") {
    if (!isLoggedIn) return jsonResponse({ message: "Belum login" }, 401);
    return jsonResponse({ user: mockUser });
  }

  if (path === "/auth/login" && method === "POST") {
    isLoggedIn = true;
    if (typeof body.email === "string" && body.email.trim()) {
      mockUser = { ...mockUser, email: body.email.trim() };
    }
    return jsonResponse({ user: mockUser });
  }

  if (path === "/auth/register" && method === "POST") {
    if (typeof body.name === "string" && body.name.trim()) {
      mockUser = { ...mockUser, name: body.name.trim() };
    }
    if (typeof body.email === "string" && body.email.trim()) {
      mockUser = { ...mockUser, email: body.email.trim() };
    }
    return jsonResponse({ message: "Registrasi berhasil", user: mockUser }, 201);
  }

  if (path === "/auth/logout" && method === "POST") {
    isLoggedIn = false;
    return jsonResponse({ message: "Logout berhasil" });
  }

  if (path === "/profile" && method === "GET") {
    return jsonResponse(mockUser);
  }

  if (path === "/profile" && method === "PATCH") {
    mockUser = {
      ...mockUser,
      name: typeof body.name === "string" ? body.name : mockUser.name,
      role: typeof body.role === "string" ? body.role : mockUser.role,
      bio: typeof body.bio === "string" ? body.bio : mockUser.bio,
      tags: typeof body.tags === "string" ? body.tags : mockUser.tags,
      avatar: typeof body.avatar === "string" ? body.avatar : mockUser.avatar,
    };
    return jsonResponse(mockUser);
  }

  if (path === "/favorites" && method === "GET") {
    return jsonResponse(mockFavorites);
  }

  if (path === "/favorites" && method === "POST") {
    const itemBaru: MockFavorite = {
      id: nextFavId++,
      user_id: mockUser.user_id,
      name: String(body.name || "").trim(),
      region: String(body.region || "Sumatra").trim(),
      done: false,
    };
    mockFavorites = [itemBaru, ...mockFavorites];
    return jsonResponse(itemBaru, 201);
  }

  if (path === "/favorites" && method === "PATCH") {
    const targetId = Number(body.id);
    const statusBaru = Boolean(body.done);
    mockFavorites = mockFavorites.map((item) =>
      item.id === targetId ? { ...item, done: statusBaru } : item,
    );
    return jsonResponse({ id: targetId, done: statusBaru });
  }

  if (path === "/favorites" && method === "DELETE") {
    const targetId = Number(body.id);
    mockFavorites = mockFavorites.filter((item) => item.id !== targetId);
    return jsonResponse({ message: "Kuliner berhasil dihapus." });
  }

  if (path === "/orders/tables" && method === "GET") {
    return jsonResponse({ taken: takenTables });
  }

  if (path === "/orders" && method === "POST") {
    const items = Array.isArray(body.items)
      ? (body.items as Array<{ id: string; qty: number }>)
      : [];
    const subtotal = items.reduce((sum, it) => {
      const found = menuItems.find((m) => m.id === it.id);
      return sum + (found ? found.price * Number(it.qty || 1) : 0);
    }, 0);
    const total = subtotal + Math.round(subtotal * 0.1);
    const orderNumber = `MB-${String(nextOrderNum++).padStart(3, "0")}`;

    if (body.type === "dinein" && body.table) {
      const meja = Number(body.table);
      if (meja > 0 && !takenTables.includes(meja)) {
        takenTables.push(meja);
      }
    }

    return jsonResponse({ order_number: orderNumber, total }, 201);
  }

  if (path === "/feedback" && method === "POST") {
    return jsonResponse(
      { message: "Terima kasih, masukanmu sudah terkirim!" },
      201,
    );
  }

  return jsonResponse({});
}