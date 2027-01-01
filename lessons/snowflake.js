LESSONS["snowflake"] = [
    ["Dùng Snowflake", "Using Snowflake", [
      ["Tạo cụm máy và bảng", "Creating compute and a table",
        "Cụm máy tự ngủ sau 60 giây không có việc và tự dậy khi có câu hỏi.",
        "The compute sleeps after 60 idle seconds and wakes when a query arrives.",
        [[`CREATE WAREHOUSE report_wh
  WAREHOUSE_SIZE = 'XSMALL'
  AUTO_SUSPEND = 60
  AUTO_RESUME = TRUE;

CREATE DATABASE shop;
CREATE TABLE shop.public.orders (
  id NUMBER, city STRING, total NUMBER(10, 2), created_at TIMESTAMP_NTZ
);`, "", "sql"]]],
      ["Nạp file", "Loading files",
        "Đưa file lên stage, tức nơi tạm chứa, rồi `COPY INTO` bảng.",
        "Put files on a stage, a holding area, then `COPY INTO` the table.",
        [[`CREATE STAGE shop.public.incoming;
PUT file:///tmp/orders.csv @shop.public.incoming;

COPY INTO shop.public.orders
FROM @shop.public.incoming
FILE_FORMAT = (TYPE = CSV SKIP_HEADER = 1);`, "", "sql"]]],
      ["Quay lại lúc trước", "Going back in time",
        "Lỡ xóa nhầm thì xem lại bảng của một giờ trước, hoặc lấy lại bảng đã xóa.",
        "After a mistake, read the table as it was an hour ago, or bring back a dropped one.",
        [[`SELECT COUNT(*) FROM shop.public.orders AT (OFFSET => -3600);

DROP TABLE shop.public.orders;
UNDROP TABLE shop.public.orders;`, "", "sql"]]]
    ]]
];
