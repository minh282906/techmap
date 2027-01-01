LESSONS["oracle-db"] = [
    ["Cơ bản", "Basics", [
      ["Chạy thử trên máy", "Trying it locally",
        "Bản Free có sẵn container. Lần đầu khởi động mất vài phút. `FREEPDB1` là database con có sẵn để bạn tạo bảng.",
        "The Free edition comes as a container. The first start takes a few minutes. `FREEPDB1` is the built-in database for your tables.",
        [[`docker run -d --name oracle -p 1521:1521 -e ORACLE_PWD=change-me \\
  container-registry.oracle.com/database/free:latest
docker logs -f oracle
docker exec -it oracle sqlplus system@FREEPDB1`, "", "sh"]]],
      ["Tạo bảng và truy vấn", "Creating a table and querying",
        "`VARCHAR2` và `NUMBER` là kiểu riêng của Oracle. `FETCH FIRST` thay cho `LIMIT`.",
        "`VARCHAR2` and `NUMBER` are Oracle types. `FETCH FIRST` replaces `LIMIT`.",
        [[`CREATE TABLE products (
  id    NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  VARCHAR2(100) NOT NULL,
  price NUMBER(10, 2) NOT NULL
);

INSERT INTO products (name, price) VALUES ('Pen', 5);
COMMIT;

SELECT name, price FROM products
ORDER BY price DESC
FETCH FIRST 10 ROWS ONLY;`, "", "sql"]]],
      ["Viết thủ tục PL/SQL", "Writing a PL/SQL procedure",
        "Logic chạy ngay trong database. `%TYPE` lấy đúng kiểu của cột.",
        "Logic runs inside the database. `%TYPE` copies the type of a column.",
        [[`CREATE OR REPLACE PROCEDURE raise_price(
  p_id      products.id%TYPE,
  p_percent NUMBER
) AS
BEGIN
  UPDATE products SET price = price * (1 + p_percent / 100)
  WHERE id = p_id;
  IF SQL%ROWCOUNT = 0 THEN
    RAISE_APPLICATION_ERROR(-20001, 'Product not found');
  END IF;
END;
/`, "", "sql"]]]
    ]]
];
