# CampusFix backend
Needs JDK 21+, Maven, MySQL. Create the database first with the CampusFix_Database scripts (01 to 04).
Set DB_USER / DB_PASSWORD, then run: `mvn spring-boot:run` (http://localhost:8080)

## Postman flow
1. POST /api/auth/login {"email":"admin@campusfix.com","password":"Admin@12345"} (send the token as Bearer)
2. Admin: POST /api/categories {"categoryName":"Wi-Fi","description":"Network issues"}
3. Admin: POST /api/admin/staff {"name":"Ravi","email":"ravi@campus.com","password":"Staff@12345"}
4. POST /api/auth/register {"name":"Asha","email":"asha@campus.com","password":"Student@123"}
5. Student: POST /api/complaints {"title":"No Wi-Fi","description":"Down since morning","location":"Lab 2","categoryId":1}
6. Admin: PATCH /api/admin/complaints/1/assign/{staffId}
7. Admin: PATCH /api/admin/complaints/1/status {"status":"IN_PROGRESS","remarks":"Checking router"}
8. Student: GET /api/complaints/1/history
