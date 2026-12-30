LESSONS["gin"] = [
    ["Dùng Gin", "Using Gin", [
      ["Route và binding", "Routes and binding",
        "`ShouldBindJSON` đọc body và kiểm tra theo tag `binding`. Trả lời xong phải `return`, Gin không tự dừng handler.",
        "`ShouldBindJSON` reads the body and checks the `binding` tags. `return` after responding: Gin doesn't stop the handler for you.",
        [[`type NewUser struct {
	Email string \`json:"email" binding:"required,email"\`
	Age   int    \`json:"age" binding:"gte=13"\`
}

func main() {
	r := gin.Default()
	r.POST("/users", func(c *gin.Context) {
		var in NewUser
		if err := c.ShouldBindJSON(&in); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusCreated, in)
	})
	r.Run(":8080")
}`, ""]]],
      ["Middleware và nhóm route", "Middleware and route groups",
        "Middleware gọi `c.Next()` để đi tiếp, `c.Abort...` để dừng chuỗi.",
        "Middleware calls `c.Next()` to continue or `c.Abort...` to stop the chain.",
        [[`func Auth(verify func(string) (string, error)) gin.HandlerFunc {
	return func(c *gin.Context) {
		user, err := verify(strings.TrimPrefix(c.GetHeader("Authorization"), "Bearer "))
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
			return
		}
		c.Set("user", user)
		c.Next()
	}
}
api := r.Group("/api", Auth(verify))`, ""]]],
      ["Context và goroutine", "Context and goroutines",
        "Truyền `c.Request.Context()` xuống database để hủy truy vấn khi client ngắt. Dùng `c.Copy()` nếu đưa context vào goroutine, vì Gin tái sử dụng nó.",
        "Pass `c.Request.Context()` to the database so queries cancel when the client leaves. Use `c.Copy()` before handing the context to a goroutine, since Gin reuses it.",
        [[`r.GET("/report", func(c *gin.Context) {
	rows, err := db.QueryContext(c.Request.Context(), "SELECT id, total FROM orders")
	if err != nil {
		c.Status(http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	cp := c.Copy()
	go audit(cp.FullPath(), cp.ClientIP())
})`, ""]]]
    ]]
];
