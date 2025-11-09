import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
    const [message, setMessage] = useState("");

    const formik = useFormik({
        initialValues: { username: "", password: "" },
        validationSchema: Yup.object({
            username: Yup.string().required("Nhập username"),
            password: Yup.string().required("Nhập password"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            setMessage("");
            try {
                const res = await axios.post("http://localhost:8080/api/users/login", values);
                localStorage.setItem("token", res.data);
                setMessage("✅ Đăng nhập thành công!");
            } catch (err) {
                setMessage("❌ Sai tài khoản hoặc mật khẩu!");
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div
            className="container d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #ffe4ec 0%, #f8c7d8 100%)",
            }}
        >
            <div
                className="card shadow-lg p-4"
                style={{
                    width: "100%",
                    maxWidth: "400px",
                    borderRadius: "20px",
                    border: "none",
                    backgroundColor: "white",
                }}
            >
                <h2 className="text-center mb-4 fw-bold" style={{ color: "#d63384" }}>
                    💕 Đăng nhập
                </h2>

                <form onSubmit={formik.handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Username</label>
                        <input
                            name="username"
                            type="text"
                            className={`form-control ${formik.touched.username && formik.errors.username ? "is-invalid" : ""
                                }`}
                            value={formik.values.username}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.username && formik.errors.username && (
                            <div className="invalid-feedback">{formik.errors.username}</div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <input
                            name="password"
                            type="password"
                            className={`form-control ${formik.touched.password && formik.errors.password ? "is-invalid" : ""
                                }`}
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <div className="invalid-feedback">{formik.errors.password}</div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="btn w-100 fw-semibold"
                        style={{ backgroundColor: "#d63384", color: "white", borderRadius: "10px" }}
                    >
                        {formik.isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
                    </button>
                </form>

                {message && (
                    <div
                        className="mt-4 text-center fw-semibold"
                        style={{ color: message.startsWith("✅") ? "green" : "red" }}
                    >
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
}
