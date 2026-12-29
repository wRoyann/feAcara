"use client";

import { Button, Card, Form, Input, InputGroup, Label, Spinner, TextField } from "@heroui/react";
import Link from "next/link";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useRegister } from "./logic";
import { Controller } from "react-hook-form";

export default function Register() {
    const { isPasswordVisible, handleVisiblePassword, control, handleSubmit, handleRegister, pendingRegister, errors } =
        useRegister();

    return (
        <div className="mx-auto w-full max-w-md">
            <Card className="overflow-hidden">
                <Card.Header className="px-8 pt-8 pb-6">
                    <Card.Title className="text-2xl font-bold text-danger">Create an account</Card.Title>
                    <Card.Description className="mt-1 text-sm text-default-500">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="font-semibold text-danger-400">
                            Login here
                        </Link>
                    </Card.Description>
                </Card.Header>

                <Form
                    onSubmit={handleSubmit((data) =>
                        handleRegister({
                            fullName: data.fullName,
                            userName: data.userName,
                            email: data.email,
                            password: data.password,
                            confirmPassword: data.confirmPassword,
                        }),
                    )}
                >
                    <Card.Content className="px-8">
                        <div className="flex flex-col gap-5">
                            <TextField className="w-full" name="fullName">
                                <Label>Full Name</Label>
                                <Controller
                                    name="fullName"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            {...field}
                                            className="w-full"
                                            aria-label="Full Name"
                                            placeholder="Royan Ganteng"
                                        />
                                    )}
                                />
                            </TextField>

                            <TextField className="w-full" name="userName">
                                <Label>Username</Label>
                                <Controller
                                    name="userName"
                                    control={control}
                                    render={({ field }) => (
                                        <Input {...field} className="w-full" placeholder="royanganteng" />
                                    )}
                                />
                            </TextField>

                            <TextField className="w-full" name="email" type="email">
                                <Label>Email</Label>
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            {...field}
                                            className="w-full"
                                            type="email"
                                            placeholder="email@example.com"
                                        />
                                    )}
                                />
                            </TextField>

                            <TextField className="w-full" name="password">
                                <Label>Password</Label>
                                <InputGroup className="w-full">
                                    <Controller
                                        name="password"
                                        control={control}
                                        render={({ field }) => (
                                            <InputGroup.Input
                                                {...field}
                                                className="w-full"
                                                type={isPasswordVisible.password ? "text" : "password"}
                                                placeholder="Enter your password"
                                            />
                                        )}
                                    />
                                    <InputGroup.Suffix className="pe-1">
                                        <Button
                                            isIconOnly
                                            aria-label={isPasswordVisible.password ? "Hide password" : "Show password"}
                                            size="sm"
                                            variant="ghost"
                                            onPress={() => handleVisiblePassword("password")}
                                        >
                                            {isPasswordVisible.password ? (
                                                <Eye className="size-4" />
                                            ) : (
                                                <EyeSlash className="size-4" />
                                            )}
                                        </Button>
                                    </InputGroup.Suffix>
                                </InputGroup>
                            </TextField>

                            <TextField className="w-full" name="confirmPassword">
                                <Label>Password Confirmation</Label>
                                <InputGroup className="w-full">
                                    <Controller
                                        name="confirmPassword"
                                        control={control}
                                        render={({ field }) => (
                                            <InputGroup.Input
                                                {...field}
                                                className="w-full"
                                                type={isPasswordVisible.passwordConfirmation ? "text" : "password"}
                                                placeholder="Repeat your password"
                                            />
                                        )}
                                    />
                                    <InputGroup.Suffix className="pe-1">
                                        <Button
                                            isIconOnly
                                            aria-label={
                                                isPasswordVisible.passwordConfirmation
                                                    ? "Hide password confirmation"
                                                    : "Show password confirmation"
                                            }
                                            size="sm"
                                            variant="ghost"
                                            onPress={() => handleVisiblePassword("passwordConfirmation")}
                                        >
                                            {isPasswordVisible.passwordConfirmation ? (
                                                <Eye className="size-4" />
                                            ) : (
                                                <EyeSlash className="size-4" />
                                            )}
                                        </Button>
                                    </InputGroup.Suffix>
                                </InputGroup>
                            </TextField>
                        </div>
                    </Card.Content>

                    <Card.Footer className="mt-6 px-8 pb-8">
                        {errors.root?.message && (
                            <p className="mb-3 w-full text-sm text-danger" role="alert">
                                {errors.root.message}
                            </p>
                        )}
                        <Button className="w-full font-semibold" type="submit" isDisabled={pendingRegister}>
                            {pendingRegister ? <Spinner color="current" /> : "Register"}
                        </Button>
                    </Card.Footer>
                </Form>
            </Card>
        </div>
    );
}
