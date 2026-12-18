// Generated from https://raw.githubusercontent.com/fedorakooo/Auto-Dealer-System-Backend/main/docs/openapi.json. Do not edit manually.
export const operations = {
  "signup_api_v1_auth_signup_post": {
    "method": "POST",
    "path": "/api/v1/auth/signup"
  },
  "signin_api_v1_auth_signin_post": {
    "method": "POST",
    "path": "/api/v1/auth/signin"
  },
  "login_api_v1_auth_login_post": {
    "method": "POST",
    "path": "/api/v1/auth/login"
  },
  "auth_refresh_api_v1_auth_refresh_post": {
    "method": "POST",
    "path": "/api/v1/auth/refresh"
  },
  "logout_api_v1_auth_logout_post": {
    "method": "POST",
    "path": "/api/v1/auth/logout"
  },
  "health_check_api_v1_health_get": {
    "method": "GET",
    "path": "/api/v1/health"
  },
  "database_health_check_api_v1_health_database_get": {
    "method": "GET",
    "path": "/api/v1/health/database"
  },
  "create_user_api_v1_users_post": {
    "method": "POST",
    "path": "/api/v1/users"
  },
  "list_users_api_v1_users_get": {
    "method": "GET",
    "path": "/api/v1/users"
  },
  "get_user_by_id_api_v1_users__user_id__get": {
    "method": "GET",
    "path": "/api/v1/users/{user_id}"
  },
  "update_user_api_v1_users__user_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/users/{user_id}"
  },
  "delete_user_api_v1_users__user_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/users/{user_id}"
  },
  "create_customer_api_v1_customers_post": {
    "method": "POST",
    "path": "/api/v1/customers"
  },
  "get_customer_api_v1_customers__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/customers/{customer_id}"
  },
  "update_customer_api_v1_customers__customer_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/customers/{customer_id}"
  },
  "delete_customer_api_v1_customers__customer_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/customers/{customer_id}"
  },
  "get_customer_by_user_id_api_v1_customers_user__user_id__get": {
    "method": "GET",
    "path": "/api/v1/customers/user/{user_id}"
  },
  "list_cities_api_v1_cities_get": {
    "method": "GET",
    "path": "/api/v1/cities"
  },
  "create_city_api_v1_cities_post": {
    "method": "POST",
    "path": "/api/v1/cities"
  },
  "get_city_api_v1_cities__city_id__get": {
    "method": "GET",
    "path": "/api/v1/cities/{city_id}"
  },
  "update_city_api_v1_cities__city_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/cities/{city_id}"
  },
  "delete_city_api_v1_cities__city_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/cities/{city_id}"
  },
  "create_dealership_api_v1_dealerships_post": {
    "method": "POST",
    "path": "/api/v1/dealerships"
  },
  "list_dealerships_api_v1_dealerships_get": {
    "method": "GET",
    "path": "/api/v1/dealerships"
  },
  "get_dealership_api_v1_dealerships__dealership_id__get": {
    "method": "GET",
    "path": "/api/v1/dealerships/{dealership_id}"
  },
  "update_dealership_api_v1_dealerships__dealership_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/dealerships/{dealership_id}"
  },
  "delete_dealership_api_v1_dealerships__dealership_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/dealerships/{dealership_id}"
  },
  "get_active_dealerships_api_v1_dealerships_active_get": {
    "method": "GET",
    "path": "/api/v1/dealerships/active"
  },
  "get_dealerships_by_city_api_v1_dealerships_city__city_id__get": {
    "method": "GET",
    "path": "/api/v1/dealerships/city/{city_id}"
  },
  "get_dealerships_by_country_api_v1_dealerships_country__country__get": {
    "method": "GET",
    "path": "/api/v1/dealerships/country/{country}"
  },
  "create_model_api_v1_models_post": {
    "method": "POST",
    "path": "/api/v1/models"
  },
  "list_models_api_v1_models_get": {
    "method": "GET",
    "path": "/api/v1/models"
  },
  "get_model_api_v1_models__model_id__get": {
    "method": "GET",
    "path": "/api/v1/models/{model_id}"
  },
  "update_model_api_v1_models__model_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/models/{model_id}"
  },
  "delete_model_api_v1_models__model_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/models/{model_id}"
  },
  "upload_model_media_api_v1_model_media_upload_post": {
    "method": "POST",
    "path": "/api/v1/model-media/upload"
  },
  "list_model_media_api_v1_model_media_model__model_id__get": {
    "method": "GET",
    "path": "/api/v1/model-media/model/{model_id}"
  },
  "delete_all_model_media_api_v1_model_media_model__model_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/model-media/model/{model_id}"
  },
  "get_model_media_file_api_v1_model_media__media_id__file_get": {
    "method": "GET",
    "path": "/api/v1/model-media/{media_id}/file"
  },
  "update_model_media_api_v1_model_media__media_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/model-media/{media_id}"
  },
  "delete_model_media_api_v1_model_media__media_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/model-media/{media_id}"
  },
  "list_features_api_v1_features_get": {
    "method": "GET",
    "path": "/api/v1/features"
  },
  "create_feature_api_v1_features_post": {
    "method": "POST",
    "path": "/api/v1/features"
  },
  "get_feature_api_v1_features__feature_id__get": {
    "method": "GET",
    "path": "/api/v1/features/{feature_id}"
  },
  "update_feature_api_v1_features__feature_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/features/{feature_id}"
  },
  "delete_feature_api_v1_features__feature_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/features/{feature_id}"
  },
  "get_features_by_model_api_v1_features_model__model_id__get": {
    "method": "GET",
    "path": "/api/v1/features/model/{model_id}"
  },
  "get_features_by_custom_order_api_v1_features_custom_order__custom_order_id__get": {
    "method": "GET",
    "path": "/api/v1/features/custom-order/{custom_order_id}"
  },
  "attach_feature_to_model_api_v1_features_model__model_id__attach_post": {
    "method": "POST",
    "path": "/api/v1/features/model/{model_id}/attach"
  },
  "detach_feature_from_model_api_v1_features_model__model_id__detach_post": {
    "method": "POST",
    "path": "/api/v1/features/model/{model_id}/detach"
  },
  "attach_feature_to_custom_order_api_v1_features_custom_order__custom_order_id__attach_post": {
    "method": "POST",
    "path": "/api/v1/features/custom-order/{custom_order_id}/attach"
  },
  "detach_feature_from_custom_order_api_v1_features_custom_order__custom_order_id__detach_post": {
    "method": "POST",
    "path": "/api/v1/features/custom-order/{custom_order_id}/detach"
  },
  "create_vehicle_api_v1_vehicles_post": {
    "method": "POST",
    "path": "/api/v1/vehicles"
  },
  "list_vehicles_api_v1_vehicles_get": {
    "method": "GET",
    "path": "/api/v1/vehicles"
  },
  "get_vehicle_api_v1_vehicles__vehicle_id__get": {
    "method": "GET",
    "path": "/api/v1/vehicles/{vehicle_id}"
  },
  "update_vehicle_api_v1_vehicles__vehicle_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/vehicles/{vehicle_id}"
  },
  "delete_vehicle_api_v1_vehicles__vehicle_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/vehicles/{vehicle_id}"
  },
  "search_vehicles_api_v1_vehicles_search_get": {
    "method": "GET",
    "path": "/api/v1/vehicles/search"
  },
  "get_vehicles_by_dealership_api_v1_vehicles_dealership__dealership_id__get": {
    "method": "GET",
    "path": "/api/v1/vehicles/dealership/{dealership_id}"
  },
  "create_order_api_v1_orders_post": {
    "method": "POST",
    "path": "/api/v1/orders"
  },
  "list_orders_api_v1_orders_get": {
    "method": "GET",
    "path": "/api/v1/orders"
  },
  "get_order_api_v1_orders__order_id__get": {
    "method": "GET",
    "path": "/api/v1/orders/{order_id}"
  },
  "update_order_api_v1_orders__order_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/orders/{order_id}"
  },
  "delete_order_api_v1_orders__order_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/orders/{order_id}"
  },
  "get_orders_by_customer_api_v1_orders_customer__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/orders/customer/{customer_id}"
  },
  "get_orders_by_dealership_api_v1_orders_dealership__dealership_id__get": {
    "method": "GET",
    "path": "/api/v1/orders/dealership/{dealership_id}"
  },
  "update_order_status_api_v1_orders__order_id__status_patch": {
    "method": "PATCH",
    "path": "/api/v1/orders/{order_id}/status"
  },
  "create_custom_order_api_v1_custom_orders_post": {
    "method": "POST",
    "path": "/api/v1/custom-orders"
  },
  "get_custom_order_api_v1_custom_orders__custom_order_id__get": {
    "method": "GET",
    "path": "/api/v1/custom-orders/{custom_order_id}"
  },
  "update_custom_order_api_v1_custom_orders__custom_order_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/custom-orders/{custom_order_id}"
  },
  "delete_custom_order_api_v1_custom_orders__custom_order_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/custom-orders/{custom_order_id}"
  },
  "get_custom_orders_by_customer_api_v1_custom_orders_customer__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/custom-orders/customer/{customer_id}"
  },
  "get_custom_orders_by_dealership_api_v1_custom_orders_dealership__dealership_id__get": {
    "method": "GET",
    "path": "/api/v1/custom-orders/dealership/{dealership_id}"
  },
  "update_custom_order_status_api_v1_custom_orders__custom_order_id__status_patch": {
    "method": "PATCH",
    "path": "/api/v1/custom-orders/{custom_order_id}/status"
  },
  "create_review_api_v1_reviews_post": {
    "method": "POST",
    "path": "/api/v1/reviews"
  },
  "get_review_api_v1_reviews__review_id__get": {
    "method": "GET",
    "path": "/api/v1/reviews/{review_id}"
  },
  "update_review_api_v1_reviews__review_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/reviews/{review_id}"
  },
  "delete_review_api_v1_reviews__review_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/reviews/{review_id}"
  },
  "get_reviews_by_model_api_v1_reviews_model__model_id__get": {
    "method": "GET",
    "path": "/api/v1/reviews/model/{model_id}"
  },
  "get_reviews_by_customer_api_v1_reviews_customer__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/reviews/customer/{customer_id}"
  },
  "create_test_drive_api_v1_test_drives_post": {
    "method": "POST",
    "path": "/api/v1/test-drives"
  },
  "get_test_drive_api_v1_test_drives__test_drive_id__get": {
    "method": "GET",
    "path": "/api/v1/test-drives/{test_drive_id}"
  },
  "update_test_drive_api_v1_test_drives__test_drive_id__patch": {
    "method": "PATCH",
    "path": "/api/v1/test-drives/{test_drive_id}"
  },
  "delete_test_drive_api_v1_test_drives__test_drive_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/test-drives/{test_drive_id}"
  },
  "get_test_drives_by_customer_api_v1_test_drives_customer__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/test-drives/customer/{customer_id}"
  },
  "get_test_drives_by_dealership_api_v1_test_drives_dealership__dealership_id__get": {
    "method": "GET",
    "path": "/api/v1/test-drives/dealership/{dealership_id}"
  },
  "get_test_drives_by_vehicle_api_v1_test_drives_vehicle__vehicle_id__get": {
    "method": "GET",
    "path": "/api/v1/test-drives/vehicle/{vehicle_id}"
  },
  "update_test_drive_status_api_v1_test_drives__test_drive_id__status_patch": {
    "method": "PATCH",
    "path": "/api/v1/test-drives/{test_drive_id}/status"
  },
  "add_favorite_api_v1_favorites_post": {
    "method": "POST",
    "path": "/api/v1/favorites"
  },
  "remove_favorite_api_v1_favorites_delete": {
    "method": "DELETE",
    "path": "/api/v1/favorites"
  },
  "get_favorites_api_v1_favorites_customer__customer_id__get": {
    "method": "GET",
    "path": "/api/v1/favorites/customer/{customer_id}"
  },
  "get_logs_api_v1_logs_get": {
    "method": "GET",
    "path": "/api/v1/logs"
  },
  "get_activity_stats_api_v1_logs_reports_activity_get": {
    "method": "GET",
    "path": "/api/v1/logs/reports/activity"
  },
  "get_top_users_api_v1_logs_reports_top_users_get": {
    "method": "GET",
    "path": "/api/v1/logs/reports/top-users"
  },
  "get_crud_stats_api_v1_logs_reports_crud_stats_get": {
    "method": "GET",
    "path": "/api/v1/logs/reports/crud-stats"
  },
  "get_time_series_api_v1_logs_reports_time_series_get": {
    "method": "GET",
    "path": "/api/v1/logs/reports/time-series"
  },
  "detect_anomalies_api_v1_logs_reports_anomalies_get": {
    "method": "GET",
    "path": "/api/v1/logs/reports/anomalies"
  },
  "vehicle_price_history_api_v1_vehicles__vehicle_id__price_history_get": {
    "method": "GET",
    "path": "/api/v1/vehicles/{vehicle_id}/price-history"
  },
  "vehicle_status_history_api_v1_vehicles__vehicle_id__status_history_get": {
    "method": "GET",
    "path": "/api/v1/vehicles/{vehicle_id}/status-history"
  },
  "add_vehicle_status_api_v1_vehicles__vehicle_id__status_post": {
    "method": "POST",
    "path": "/api/v1/vehicles/{vehicle_id}/status"
  },
  "order_status_history_api_v1_orders__order_id__status_history_get": {
    "method": "GET",
    "path": "/api/v1/orders/{order_id}/status-history"
  },
  "order_payments_api_v1_orders__order_id__payments_get": {
    "method": "GET",
    "path": "/api/v1/orders/{order_id}/payments"
  },
  "create_payment_api_v1_orders__order_id__payments_post": {
    "method": "POST",
    "path": "/api/v1/orders/{order_id}/payments"
  },
  "addresses_api_v1_customers_me_addresses_get": {
    "method": "GET",
    "path": "/api/v1/customers/me/addresses"
  },
  "create_address_api_v1_customers_me_addresses_post": {
    "method": "POST",
    "path": "/api/v1/customers/me/addresses"
  },
  "delete_address_api_v1_customers_me_addresses__address_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/customers/me/addresses/{address_id}"
  },
  "update_address_api_v1_customers_me_addresses__address_id__put": {
    "method": "PUT",
    "path": "/api/v1/customers/me/addresses/{address_id}"
  },
  "employee_profiles_api_v1_employees_get": {
    "method": "GET",
    "path": "/api/v1/employees"
  },
  "create_employee_profile_api_v1_employees_post": {
    "method": "POST",
    "path": "/api/v1/employees"
  },
  "service_catalog_api_v1_service_catalog_get": {
    "method": "GET",
    "path": "/api/v1/service/catalog"
  },
  "create_appointment_api_v1_service_appointments_post": {
    "method": "POST",
    "path": "/api/v1/service/appointments"
  },
  "appointments_api_v1_service_appointments_get": {
    "method": "GET",
    "path": "/api/v1/service/appointments"
  },
  "change_appointment_status_api_v1_service_appointments__appointment_id__status_patch": {
    "method": "PATCH",
    "path": "/api/v1/service/appointments/{appointment_id}/status"
  },
  "delete_appointment_api_v1_service_appointments__appointment_id__delete": {
    "method": "DELETE",
    "path": "/api/v1/service/appointments/{appointment_id}"
  },
  "create_service_order_api_v1_service_orders_post": {
    "method": "POST",
    "path": "/api/v1/service/orders"
  },
  "service_orders_api_v1_service_orders_get": {
    "method": "GET",
    "path": "/api/v1/service/orders"
  },
  "add_service_item_api_v1_service_orders__order_id__items_post": {
    "method": "POST",
    "path": "/api/v1/service/orders/{order_id}/items"
  },
  "change_service_order_status_api_v1_service_orders__order_id__status_patch": {
    "method": "PATCH",
    "path": "/api/v1/service/orders/{order_id}/status"
  },
  "inventory_api_v1_dealerships__dealership_id__inventory_get": {
    "method": "GET",
    "path": "/api/v1/dealerships/{dealership_id}/inventory"
  },
  "spare_parts_api_v1_parts_get": {
    "method": "GET",
    "path": "/api/v1/parts"
  },
  "reserve_part_api_v1_dealerships__dealership_id__inventory__part_id__reservations_post": {
    "method": "POST",
    "path": "/api/v1/dealerships/{dealership_id}/inventory/{part_id}/reservations"
  }
}
