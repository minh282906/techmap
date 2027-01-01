LESSONS["spark"] = [
    ["Dùng PySpark", "Using PySpark", [
      ["Chạy trên máy mình", "Running it locally",
        "Cần có Java. `local[*]` là dùng mọi nhân CPU của máy thay cho cụm máy.",
        "You need Java. `local[*]` uses every CPU core instead of a cluster.",
        [[`pip install pyspark`, "", "sh"],
        [`from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.master("local[*]").appName("shop").getOrCreate()

orders = spark.read.csv("orders.csv", header=True, inferSchema=True)
(orders
    .where(F.col("total") > 0)
    .groupBy("city")
    .agg(F.sum("total").alias("revenue"))
    .orderBy(F.desc("revenue"))
    .show())`, "", "python"]]],
      ["Viết bằng SQL", "Writing SQL",
        "Đặt tên cho bảng tạm rồi hỏi như database.",
        "Name a temporary view and query it like a database.",
        [[`orders.createOrReplaceTempView("orders")
spark.sql("""
    SELECT city, COUNT(*) AS n
    FROM orders
    GROUP BY city
    HAVING COUNT(*) > 100
""").show()`, "", "python"]]],
      ["Ghi kết quả chia theo ngày", "Writing results by date",
        "Mỗi ngày một thư mục, lần sau chỉ đọc ngày cần.",
        "Each day gets a folder, so later reads open only the days they need.",
        [[`(orders
    .withColumn("day", F.to_date("created_at"))
    .write.mode("overwrite")
    .partitionBy("day")
    .parquet("clean/orders"))`, "", "python"],
        [`spark-submit --master "local[4]" clean_orders.py`, "", "sh"]]]
    ]]
];
