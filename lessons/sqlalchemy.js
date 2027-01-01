LESSONS["sqlalchemy"] = [
    ["Dùng SQLAlchemy 2", "Using SQLAlchemy 2", [
      ["Khai báo và lưu", "Declaring and saving",
        "`Mapped[str]` là cột bắt buộc, `Mapped[str | None]` thì được để trống.",
        "`Mapped[str]` is a required column; `Mapped[str | None]` may be empty.",
        [[`from sqlalchemy import create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class Product(Base):
    __tablename__ = "products"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    price: Mapped[int]


engine = create_engine("sqlite:///shop.db")
Base.metadata.create_all(engine)

with Session(engine) as session:
    session.add_all([Product(name="Pen", price=5), Product(name="Bag", price=50)])
    session.commit()
    for product in session.scalars(select(Product).where(Product.price < 10)):
        print(product.name)`, "", "python"]]],
      ["Quan hệ giữa hai bảng", "Relating two tables",
        "`selectinload` lấy hết sản phẩm con trong một câu thêm, không hỏi từng cái.",
        "`selectinload` fetches all related rows in one extra query instead of one each.",
        [[`from sqlalchemy import ForeignKey, select
from sqlalchemy.orm import Mapped, mapped_column, relationship, selectinload


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    customer: Mapped[Customer] = relationship(back_populates="orders")


query = select(Customer).options(selectinload(Customer.orders))`, "", "python"]]],
      ["Migration với Alembic", "Migrations with Alembic",
        "`--autogenerate` so class với database. Đọc lại file trước khi chạy vì nó không đoán được việc đổi tên cột.",
        "`--autogenerate` compares classes with the database. Read the file first, since it can't tell a renamed column.",
        [[`alembic init migrations
alembic revision --autogenerate -m "add products"
alembic upgrade head
alembic downgrade -1`, "", "sh"]]]
    ]]
];
