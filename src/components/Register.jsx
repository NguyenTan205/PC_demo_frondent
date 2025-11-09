import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./register.css"; // theme hồng 💗

const Register = () => {
    const navigate = useNavigate();
    const [serverError, setServerError] = useState("");

    const initialValues = {
        username: "",
        password: "",
        email: "",
        phone: "",
        citizenId: "",
        firstName: "",
        lastName: "",
        nickname: "", // 🆕 thêm nickname
    };

    const validationSchema = Yup.object({
        username: Yup.string()
            .min(3, "Tên đăng nhập ít nhất 3 ký tự")
            .required("Bắt buộc nhập"),
        password: Yup.string()
            .min(6, "Mật khẩu ít nhất 6 ký tự")
            .max(15, "Tối đa 15 ký tự")
            .required("Bắt buộc nhập"),
        email: Yup.string().email("Email không hợp lệ").required("Bắt buộc nhập"),
        phone: Yup.string().required("Bắt buộc nhập"),
        citizenId: Yup.string().required("Bắt buộc nhập"),
        firstName: Yup.string().required("Bắt buộc nhập"),
        lastName: Yup.string().required("Bắt buộc nhập"),
        nickname: Yup.string(), // 🆗 không bắt buộc
    });

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        setServerError("");

        // 🧠 Nếu nickname trống thì gán theo họ + tên
        const dataToSend = {
            ...values,
            nickname:
                values.nickname?.trim() ||
                `${values.firstName.trim()} ${values.lastName.trim()}`,
        };

        try {
            const res = await axios.post(
                "http://localhost:8080/api/users/register",
                dataToSend
            );

            if (res.data.success) {
                alert("💞 Đăng ký thành công! Chuyển sang trang đăng nhập.");
                resetForm();
                navigate("/login");
            } else {
                setServerError(res.data.message || "Đăng ký thất bại, vui lòng thử lại!");
            }
        } catch (error) {
            console.error(error);
            if (error.response?.data?.message) {
                setServerError(error.response.data.message);
            } else {
                setServerError("❌ Không thể kết nối máy chủ. Vui lòng thử lại sau.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="register-page">
            <div className="register-card shadow">
                <h2 className="text-center fw-bold mb-4 text-gradient">
                    💗 Đăng ký hẹn hò
                </h2>

                {serverError && (
                    <div className="alert alert-danger text-center py-2">
                        {serverError}
                    </div>
                )}

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form>
                            {[
                                { name: "username", label: "Tên đăng nhập" },
                                { name: "password", label: "Mật khẩu", type: "password" },
                                { name: "email", label: "Email" },
                                { name: "phone", label: "Số điện thoại" },
                                { name: "citizenId", label: "CMND/CCCD" },
                                { name: "firstName", label: "Tên" },
                                { name: "lastName", label: "Họ" },
                                { name: "nickname", label: "Nickname (tùy chọn)" }, // 🆕
                            ].map(({ name, label, type = "text" }) => (
                                <div className="mb-3" key={name}>
                                    <label className="form-label fw-semibold">{label}</label>
                                    <Field
                                        type={type}
                                        name={name}
                                        className="form-control form-control-pink"
                                    />
                                    <ErrorMessage
                                        name={name}
                                        component="div"
                                        className="text-danger small mt-1"
                                    />
                                </div>
                            ))}

                            <button
                                type="submit"
                                className="btn btn-pink w-100"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "💌 Đang xử lý..." : "💖 Đăng ký ngay"}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default Register;
