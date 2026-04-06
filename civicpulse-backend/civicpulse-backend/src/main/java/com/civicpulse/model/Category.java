package com.civicpulse.model;

import jakarta.persistence.*;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String icon;

    @ManyToOne
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    private int slaDays = 3;

    public Category() {}

    public static CategoryBuilder builder() { return new CategoryBuilder(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }
    public int getSlaDays() { return slaDays; }
    public void setSlaDays(int slaDays) { this.slaDays = slaDays; }

    public static class CategoryBuilder {
        private Long id; private String name; private String icon;
        private Department department; private int slaDays = 3;
        public CategoryBuilder id(Long id) { this.id = id; return this; }
        public CategoryBuilder name(String n) { this.name = n; return this; }
        public CategoryBuilder icon(String i) { this.icon = i; return this; }
        public CategoryBuilder department(Department d) { this.department = d; return this; }
        public CategoryBuilder slaDays(int s) { this.slaDays = s; return this; }
        public Category build() {
            Category c = new Category();
            c.id = this.id; c.name = this.name; c.icon = this.icon;
            c.department = this.department; c.slaDays = this.slaDays;
            return c;
        }
    }
}