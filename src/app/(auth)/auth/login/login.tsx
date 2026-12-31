"use client";

import { Button, Card, Form, Input, InputGroup, Label, Spinner, TextField } from "@heroui/react";
import Link from "next/link";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { Controller } from "react-hook-form";
import { useLogin } from "./logic";

export default function Login() {
    const { isPasswordVisible, handleVisiblePassword, control, handleLogin, handleSubmit, pendingLogin, errors } =
        useLogin();
    return (
        <div className="mx-auto w-full max-w-md">
            <Card className="overflow-hidden">
                <Card.Header className="px-8 pt-8 pb-6">
                    <Card.Title className="text-2xl font-bold text-danger">Login</Card.Title>
                    <Card.Description className="mt-1 text-sm text-default-500">
                        Dont have an account?{" "}
                        <Link href="/auth/register" className="font-semibold text-danger-400">
                            Register here
                        </Link>
                    </Card.Description>
                </Card.Header>

                <Form
                    onSubmit={handleSubmit((data) =>
                        handleLogin({
                            indetifier: data.indetifier,
                            password: data.password,
                        }),
                    )}
                >
                    <Card.Content className="px-8">
                        <div className="flex flex-col gap-5">
                            <TextField className="w-full" name="indetifier">
                                <Label>Username / Email</Label>
                                <Controller
                                    name="indetifier"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            {...field}
                                            className="w-full"
                                            aria-label="Username / Email"
                                            placeholder="Royan Ganteng"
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
                        </div>
                    </Card.Content>

                    <Card.Footer className="mt-6 px-8 pb-8">
                        {errors.root?.message && (
                            <p className="mb-3 w-full text-sm text-danger" role="alert">
                                {errors.root.message}
                            </p>
                        )}
                        <Button className="w-full font-semibold" type="submit" isDisabled={pendingLogin}>
                            {pendingLogin ? <Spinner color="current" /> : "Login"}
                        </Button>
                    </Card.Footer>
                </Form>
            </Card>
        </div>
    );
}
