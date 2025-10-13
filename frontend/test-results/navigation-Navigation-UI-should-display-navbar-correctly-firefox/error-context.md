# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e5]:
        - img [ref=e6]
        - generic [ref=e9]: TODO App
      - heading "Welcome to your task manager" [level=2] [ref=e10]
      - paragraph [ref=e11]: Organize your tasks and boost your productivity
    - generic [ref=e13]:
      - generic [ref=e14]:
        - generic [ref=e16]: Sign In
        - generic [ref=e18]:
          - generic [ref=e19]:
            - generic [ref=e20]: Email
            - textbox "Email" [ref=e21]:
              - /placeholder: Enter your email
          - generic [ref=e22]:
            - generic [ref=e23]: Password
            - textbox "Password" [ref=e24]:
              - /placeholder: Enter your password
          - button "Sign In" [ref=e25]
      - paragraph [ref=e27]:
        - text: Don't have an account?
        - link "Sign up here" [ref=e28] [cursor=pointer]:
          - /url: /signup
          - button "Sign up here" [ref=e29]
  - region "Notifications alt+T"
  - button "Open Next.js Dev Tools" [ref=e35] [cursor=pointer]:
    - img [ref=e36]
  - alert [ref=e40]
```