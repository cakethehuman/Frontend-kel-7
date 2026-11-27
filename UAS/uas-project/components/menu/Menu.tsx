"use client";

import "@/app/css/constants.css";
import Image from "next/image";
import { Stack, Container, Row, Col } from "react-bootstrap";
import { menuCategories, menuItems, type MenuItem } from "@/data/menu";
import { CartStore } from "@/lib/cartStore";
import { rupiah } from "@/lib/format";
import { useRouter } from "next/navigation";

export default function Menu() {
  const router = useRouter();

  const order = (item: MenuItem) => {
    CartStore.add(item);
    router.push("/cart-info");
  };

  return (
    <Stack gap={4} className="px-3 py-3">
      {menuCategories.map((category) => {
        const categoryItems = menuItems.filter(
          (item) => item.category.toLowerCase() === category.toLowerCase(),
        );

        if (categoryItems.length === 0) return null;

        return (
          <section key={category} id={category} className="my-2">
            <div className="d-flex justify-content-center mb-3">
              <h2 className="text-danger fw-bold border-bottom border-danger pb-1">
                {category} Menu
              </h2>
            </div>

            <Container className="py-2 px-3">
              <Row xs={1} md={2} lg={3} className="g-4">
                {categoryItems.map((item) => (
                  <Col key={item.id}>
                    <div className="bg-darker-beige w-100 rounded-4 p-3 h-100 shadow-sm d-flex flex-column justify-content-between transition-hover">
                      <div>
                        <div
                          className="position-relative overflow-hidden rounded-3 mb-3"
                          style={{ height: "200px" }}
                        >
                          <Image
                            src={item.img}
                            alt={item.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-fit-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "/IMG/mie_belitung.webp";
                            }}
                            priority={false}
                            unoptimized
                          />
                        </div>

                        <h3
                          className="h5 fw-bold text-dark text-truncate mb-2"
                          title={item.name}
                        >
                          {item.name}
                        </h3>

                        <p
                          className="text-muted small mb-3"
                          style={{
                            minHeight: "44px",
                            maxHeight: "44px",
                            lineHeight: "22px",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                          title={item.description}
                        >
                          {item.description ||
                            "Hidangan khas Belitung lezat dan nikmat pilihan."}
                        </p>
                      </div>

                      <div className="d-flex justify-content-between align-items-end pt-2 border-top border-dark border-opacity-10">
                        <div>
                          <p className="text-muted small mb-0">Harga</p>
                          <p className="h5 fw-bold text-danger mb-0">
                            {rupiah(item.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="btn btn-sm bg-primary-color text-light add-to-cart px-3 py-2 rounded-3 shadow-sm d-flex align-items-center gap-1"
                          aria-label={`Tambahkan ${item.name} ke keranjang`}
                          onClick={() => order(item)}
                        >
                          <i className="bi bi-cart-plus" aria-hidden="true"></i>
                          <span>Pesan</span>
                        </button>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Container>
          </section>
        );
      })}
    </Stack>
  );
}